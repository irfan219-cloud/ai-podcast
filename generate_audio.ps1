Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$synth.SetOutputToWaveFile('video_narration.wav')

$slideContent = Get-Content -Path 'presentation_slides.md' -Raw

# Clean the text for narration
$textToSpeak = $slideContent -replace '---', '' -replace '#+\s*', '' -replace '\*\*|\*', ''

$synth.Speak($textToSpeak)
$synth.Dispose()

Write-Host 'Audio generation complete.'
