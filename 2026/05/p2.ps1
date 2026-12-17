function RunParts {
    param(
        [string]$content,
        [int]$value
    )

    $result = $value
    if ($content -match "\[(\d+)\]") {
        $result = [int](([string]$result) + $Matches[1])
    } elseif ($content -match "\[\*(\d+)\]") {
        $result *= [int]$Matches[1]
    } elseif ($content -match "\[/(\d+)\]") {
        $result = [int][Math]::Floor($result / [int]$Matches[1])
    } elseif ($content -match "\[(\d+)->(\d+)\]") {
        $result = [int] (([string]$result) -replace $Matches[1], $Matches[2])
    } elseif ($content -match "\[oct\]") {
        $result = [int][System.Convert]::ToString([string]$result, 8)
    } elseif ($content -match "\[bksp\]") {
        $result = [int]([string]$result -replace '.$')
    } else {
        throw "Unknown command $content"
    }
    if (([string]$result).Length -gt 4) {
        return $value
    } else {
        return $result
    }
}


$parts = (Get-Content -Path (Join-Path -Path $PSScriptRoot -ChildPath "input.txt")) -Join '' -Split ' '

$checked = @{}
$unchecked = @{0 = 1}
while ($unchecked.Count -gt 0) {

    $checking = $unchecked.Keys | Select-Object -First 1
    $unchecked.Remove($checking)
    $checked[$checking] = 1

    foreach ($part in $parts) {
        $pr = RunParts -content $part -value $checking
        if ($checked[$pr]) {
        } else {
            $unchecked[$pr] = 1
        }
    }
}

$sum = 0
$checked.Keys | ForEach-Object {
    $sum += $_
}
"Sum: $sum"