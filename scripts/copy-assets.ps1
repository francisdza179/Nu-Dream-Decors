$source = 'D:\Website Development\Nu Dream Decors\Nu Dream Decors Assets\Google Business Images'
$dest = 'D:\Website Development\Nu Dream Decors\Nu Dream Decors Website\public'

$mapping = @(
  @{ Source = 'a-car-parked-under-a-sign-that-says-no-dream-1c0959c4.jpg'; Target = 'hero-index.jpg' },
  @{ Source = 'the-interior-of-a-car-with-red-leather-seats-abfde709.jpg'; Target = 'hero-about.jpg' },
  @{ Source = 'a-man-is-fixing-a-car-in-a-garage-eed3c020.jpg'; Target = 'hero-services.jpg' },
  @{ Source = 'a-man-is-standing-in-front-of-a-store-a853afed.jpg'; Target = 'hero-contact.jpg' },
  @{ Source = 'a-car-parked-under-a-sign-that-says-no-dream-1c0959c4.jpg'; Target = 'og-image.jpg' },
  @{ Source = 'a-car-with-a-headlight-and-a-light-on-it-aad9f518.jpg'; Target = 'service-led.jpg' },
  @{ Source = 'polk-audio-products-polk-audio-products-polk-audio-products-polk-audio-products-polk-audio-products-polk-audio-products-polk-audio-f40cccf5.jpg'; Target = 'service-audio.jpg' },
  @{ Source = 'a-black-leather-car-seat-with-black-stitching-402215b0.jpg'; Target = 'service-seat-covers.jpg' },
  @{ Source = 'a-red-car-parked-in-front-of-a-building-f88ef9a7.jpg'; Target = 'service-sun-films.jpg' },
  @{ Source = 'a-car-with-a-leather-floor-mat-and-a-steering-c848c30d.jpg'; Target = 'service-interior-styling.jpg' },
  @{ Source = 'rear-bumper-bar-for-toyota-crx-ff7718fc.jpg'; Target = 'service-exterior-styling.jpg' },
  @{ Source = 'a-man-is-fixing-a-car-in-a-garage-eed3c020.jpg'; Target = 'about-workshop.jpg' },
  @{ Source = 'a-red-leather-car-seat-cover-170445f5.jpg'; Target = 'services-process.jpg' }
)

foreach ($item in $mapping) {
  Copy-Item -Path "$source\$($item.Source)" -Destination "$dest\$($item.Target)" -Force
  Write-Host "Copied $($item.Target)"
}
