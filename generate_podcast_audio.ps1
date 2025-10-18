Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer

# You can select a specific voice if you have multiple installed
# $synth.SelectVoice('Microsoft Zira Desktop')

$synth.SetOutputToWaveFile('podcast_audio.wav')

$scriptContent = Get-Content -Path 'podcast_script.md' -Raw

# Clean the text for narration: remove music cues, host labels, and markdown formatting
$textToSpeak = $scriptContent -replace '\*\*|\*','' -replace '\(.*\)', '' -replace 'Host:', ''

$synth.Speak($textToSpeak)
$synth.Dispose()

Write-Host 'Podcast audio generation complete. Saved as podcast_audio.wav'
