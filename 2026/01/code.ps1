$map = @{}
Get-Content -Path (Join-Path -Path $PSScriptRoot -ChildPath "input.txt") 
    | ForEach-Object { $map[[int]$_] += 1 }
$result_p1 = 1
$map.GetEnumerator() 
    | Sort-Object Value -Descending
    | Select-Object -First 3
    | ForEach-Object { $result_p1 *= $_.Key }
$result_p1


$result_p2 = 1
$map.GetEnumerator() 
    | Sort-Object Value
    | Select-Object -First 3
    | ForEach-Object { $result_p2 *= $_.Key }
$result_p2