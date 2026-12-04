# Resizes the source artwork in assets/images into the JPEGs used on the home page.
# Run from the repository root in Windows PowerShell: & .\_tools\make-hero-images.ps1
Add-Type -AssemblyName System.Drawing
$images = Join-Path (Resolve-Path .) 'assets\images'
$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 84L

function Save-Resized($source, $target, $width) {
    $src = [System.Drawing.Image]::FromFile($source)
    $height = [int]($src.Height * $width / $src.Width)
    $bmp = New-Object System.Drawing.Bitmap $width, $height
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = 'HighQualityBicubic'
    $g.DrawImage($src, 0, 0, $width, $height)
    $bmp.Save($target, $jpeg, $params)
    $g.Dispose(); $bmp.Dispose(); $src.Dispose()
}

$banner = Join-Path $images 'marinelife_banner_main.png'
Save-Resized $banner (Join-Path $images 'marinelife-banner.jpg') 1024
Save-Resized $banner (Join-Path $images 'marinelife-banner-small.jpg') 640
