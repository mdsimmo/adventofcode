function RunParts {
    param(
        [string[]]$content
    )

    $result = 0
    $null = $content | ForEach-Object {
        if ($_ -match "\[(\d+)\]") {
            $result = [int](([string]$result) + $Matches[1])
        } elseif ($_ -match "\[\*(\d+)\]") {
            $result *= [int]$Matches[1]
        } elseif ($_ -match "\[/(\d+)\]") {
            $result = [int][Math]::Floor($result / [int]$Matches[1])
        } elseif ($_ -match "\[(\d+)->(\d+)\]") {
            $result = [int] (([string]$result) -replace $Matches[1], $Matches[2])
        } elseif ($_ -match "\[oct\]") {
            $result = [int][System.Convert]::ToString([string]$result, 8)
        } elseif ($_ -match "\[bksp\]") {
            $result = [int]([string]$result -replace '.$')
        } else {
            throw "Unknown command $_"
        }
    }
    return $result
}


$parts = (Get-Content -Path (Join-Path -Path $PSScriptRoot -ChildPath "input.txt")) -Join '' -Split ' '

$resultAll = @()
for ($i = 0; $i -lt $parts.Length; $i++) {
    for ($j = 0; $j -lt $parts.Length; $j++) {
        for ($k = 0; $k -lt $parts.Length; $k++) {
            $instructions = @($parts[$i], $parts[$j], $parts[$k])
            $pr = RunParts -content $instructions
            $resultAll += @($pr)
            # "$pr = $instructions"
        }
    }
}
$resultAll | Group-Object

$sum = 0
$resultAll | Group-Object | ForEach-Object {
    $sum += $_.Name
}
$sum