$content = Get-Content -Path (Join-Path -Path $PSScriptRoot -ChildPath "input.txt") | ForEach-Object{ , $_.ToCharArray() }

$maxDim = [Math]::Max($content.Length, $content[0].Length)
$count = 0
for($w = 1; $w -lt $maxDim; $w++) {
    for ($x = 0; $x + $w -lt $content.Length; $x++) {
        for ($y = 0; $y + $w -lt $content[0].Length; $y++) {
            for ($o = 0; $o -lt $w; $o++) {
                $a = $content[$x+$o][$y]
                $b = $content[$x+$w][$y+$o]
                $c = $content[$x][$y+$w-$o]
                $d = $content[$x+$w-$o][$y+$w]
                if (@($a, $b, $c, $d) -ne "#") {
                } else {
                    $count++
                }
            }
        }
    }
}
$count