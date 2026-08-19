# Prepara as fotos do site da Florenza.
#
# COMO USAR
# 1. Salve as fotos originais (as verticais, do jeito que saíram do celular)
#    dentro de  img\originais\  — o nome do arquivo não importa.
# 2. Preencha o arquivo  img\mapa.txt  com uma linha por foto, no formato:
#       nome-do-arquivo-original.jpg = nome-final-do-site.jpg
# 3. Rode este script clicando com o botão direito > "Executar com o PowerShell",
#    ou pelo terminal:  powershell -ExecutionPolicy Bypass -File .\preparar-imagens.ps1
#
# O script corta no centro, redimensiona e salva em JPEG otimizado, com o
# tamanho certo para cada posição do site.

Add-Type -AssemblyName System.Drawing

$base      = Split-Path -Parent $MyInvocation.MyCommand.Path
$origens   = Join-Path $base 'img\originais'
$destino   = Join-Path $base 'img'
$mapaPath  = Join-Path $base 'img\mapa.txt'

# Tamanho e proporção de cada arquivo final do site
$destinos = @{
  'pizza-saindo-do-forno-a-lenha.jpg'          = @{ L = 1600; A = 900  }  # hero 16:9
  'forno-a-lenha-tijolos-pizzaria-florenza.jpg'= @{ L = 1200; A = 800  }  # 3:2
  'pizza-quatro-sabores.jpg'                   = @{ L = 1000; A = 1000 }  # 1:1
  'pizza-doce-chocolate-com-morango.jpg'       = @{ L = 1000; A = 1000 }
  'esfihas-abertas-no-forno.jpg'               = @{ L = 1000; A = 1000 }
  'pizza-broto-quatro-pedacos.jpg'             = @{ L = 1000; A = 1000 }
  'pizza-na-caixa-para-delivery.jpg'           = @{ L = 1200; A = 800  }
  'pizza-presunto-queijo-azeitona.jpg'         = @{ L = 1200; A = 800  }
  'pizza-calabresa-com-catupiry.jpg'           = @{ L = 1200; A = 800  }
  'pizza-na-pa-dentro-do-forno.jpg'            = @{ L = 1200; A = 800  }
  'caixa-de-esfihas-variadas.jpg'              = @{ L = 1200; A = 800  }
  'pizza-doce-meio-a-meio.jpg'                 = @{ L = 1200; A = 800  }
  'fachada-pizzaria-florenza-massaguacu.jpg'   = @{ L = 1200; A = 800  }
  'salao-mesas-externas-florenza.jpg'          = @{ L = 1200; A = 800  }
}

if (-not (Test-Path $origens)) {
  New-Item -ItemType Directory -Force $origens | Out-Null
  Write-Host "Criei a pasta img\originais. Coloque as fotos lá e rode de novo." -ForegroundColor Yellow
  return
}
if (-not (Test-Path $mapaPath)) {
  Write-Host "Falta o arquivo img\mapa.txt. Veja o modelo em img\LEIA-ME.txt." -ForegroundColor Yellow
  return
}

function Salvar-Jpeg {
  param([System.Drawing.Bitmap]$bmp, [string]$caminho, [int]$qualidade = 85)
  $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
  $par = New-Object System.Drawing.Imaging.EncoderParameters(1)
  $par.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$qualidade)
  $bmp.Save($caminho, $codec, $par)
  $par.Dispose()
}

$feitos = 0
Get-Content $mapaPath | ForEach-Object {
  $linha = $_.Trim()
  if ($linha -eq '' -or $linha.StartsWith('#')) { return }
  $partes = $linha -split '\s*=\s*', 2
  if ($partes.Count -ne 2) { return }

  $origem = Join-Path $origens $partes[0].Trim()
  $nomeFinal = $partes[1].Trim()

  if (-not (Test-Path $origem)) { Write-Host "NAO ENCONTRADO: $($partes[0])" -ForegroundColor Red; return }
  if (-not $destinos.ContainsKey($nomeFinal)) { Write-Host "NOME FINAL DESCONHECIDO: $nomeFinal" -ForegroundColor Red; return }

  $alvoL = $destinos[$nomeFinal].L
  $alvoA = $destinos[$nomeFinal].A

  $img = [System.Drawing.Image]::FromFile($origem)
  try {
    # corte central mantendo a proporção de destino
    $propAlvo = $alvoL / $alvoA
    $propOrig = $img.Width / $img.Height
    if ($propOrig -gt $propAlvo) {
      $cortaA = $img.Height
      $cortaL = [int]([math]::Round($img.Height * $propAlvo))
    } else {
      $cortaL = $img.Width
      $cortaA = [int]([math]::Round($img.Width / $propAlvo))
    }
    $x = [int](($img.Width  - $cortaL) / 2)
    $y = [int](($img.Height - $cortaA) / 2)

    $bmp = New-Object System.Drawing.Bitmap($alvoL, $alvoA)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode  = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode    = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.SmoothingMode      = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.DrawImage($img,
      (New-Object System.Drawing.Rectangle(0, 0, $alvoL, $alvoA)),
      (New-Object System.Drawing.Rectangle($x, $y, $cortaL, $cortaA)),
      [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()

    $saida = Join-Path $destino $nomeFinal
    Salvar-Jpeg -bmp $bmp -caminho $saida -qualidade 85
    $bmp.Dispose()

    $kb = [math]::Round((Get-Item $saida).Length / 1KB)
    Write-Host "OK  $nomeFinal  ($alvoL x $alvoA, $kb KB)" -ForegroundColor Green
    $script:feitos++
  } finally {
    $img.Dispose()
  }
}

Write-Host ""
Write-Host "$feitos imagem(ns) gerada(s) em img\." -ForegroundColor Cyan
Write-Host "Confira o corte de cada uma: o corte é central e pode cortar o arco do forno." -ForegroundColor Yellow
