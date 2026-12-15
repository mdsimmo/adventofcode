function Main {
    $content = (Get-Content -Path (Join-Path -Path $PSScriptRoot -ChildPath "input.txt")) -join ''
    :outer for ($patternLength = 1; $patternLength -le $content.Length; $patternLength++) {
        $pattern = @{}
        for ($i = 0; $i -lt $content.Length; $i++) {
            $stringChar = $content[$i]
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
        $patternLength
        return
    }
    "No match found!!!"
}

Main