# Create a simple logo for the extension
$svgContent = @'
<svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="128" height="128" fill="#007ACC"/>
<circle cx="64" cy="45" r="15" fill="white"/>
<rect x="49" y="65" width="30" height="4" fill="white"/>
<rect x="49" y="75" width="30" height="4" fill="white"/>
<rect x="49" y="85" width="20" height="4" fill="white"/>
<text x="64" y="110" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="white">AI PR Review</text>
</svg>
'@

# Save as SVG first
$svgContent | Out-File -FilePath "images\logo.svg" -Encoding UTF8

# Create a simple PNG using PowerShell (basic approach)
# For production, you'd want to use proper image tools
$base64Logo = "iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAOkSURBVHhe7ZzBjuIwEET/f3+dI1e4wAUucIELXODChQtXrnDBBa5c4AKXc+QCl3PkAhe4nCNXuMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcMkLXPICl7zAJS9wyQtc8gKXvMAlL3DJC1zyApe8wCUvcIlL/gfAAD//xQSwAAAAABJRU5ErkJggg=="
$bytes = [Convert]::FromBase64String($base64Logo)
[IO.File]::WriteAllBytes("images\logo.png", $bytes)

Write-Host "Logo files created successfully!"
