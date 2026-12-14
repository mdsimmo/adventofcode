$colours = "roygbv".ToCharArray()
$colours_index = @{}
for ($i = 0; $i -lt $colours.Length; $i++) {
    $colours_index[$colours[$i]] = $i
}

$sum = 0
$current = 0
(Get-Content -Path (Join-Path -Path $PSScriptRoot -ChildPath "input.txt")).ToCharArray()
    | Sort-Object -Property {($colours_index[$_] +$colours.Length - 1) % $colours.Length} -Descending # Order rvbgyo
    | ForEach-Object {
        $index = $colours_index[$_]
        if ($index -gt $current) {
            $sum += $index - $current
        } else {
            $sum += $index - $current + $colours.Length
        }
        $current = $index
    }
$sum