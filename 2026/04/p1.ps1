function Main {
    $sum =  0
    Get-Content -Path (Join-Path -Path $PSScriptRoot -ChildPath "input.txt") 
        | ForEach-Object{ 
            :outer for ($patternLength = 1; $patternLength -le $_.Length; $patternLength++) {
                $pattern = @{}
                for ($i = 0; $i -lt $_.Length; $i++) {
                    $stringChar = $_[$i]
                    if ($stringChar -eq "?") {
                        continue
                    }
                    $patternIndex = $i % $patternLength
                    $patternChar = $pattern[$patternIndex]
                    if ($null -eq $patternChar) {
                        $pattern[$patternIndex] = $stringChar
                        continue
                    }
                    if ($patternChar -eq $stringChar) {
                        continue
                    }

                    # failed match
                    continue outer
                }
                
                # Match Found
                $sum += $patternLength
                break
            }
        }
    $sum
}

Main