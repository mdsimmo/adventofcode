$colours = "roygbv".ToCharArray()
$colours_index = @{}
for ($i = 0; $i -lt $colours.Length; $i++) {
    $colours_index[$colours[$i]] = $i
}

$content = Get-Content -Path (Join-Path -Path $PSScriptRoot -ChildPath "input.txt")
$sum = 0
$current = 0
$content.ToCharArray() | ForEach-Object {
    $index = $colours_index[$_]
    if ($index -gt $current) {
        $sum += $index - $current
    } else {
        $sum += $index - $current + $colours.Length
    }
    $current = $index
}
$sum