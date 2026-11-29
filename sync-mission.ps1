# mission.ts の 中身を、各レッスン（game1-*.md）の ```customts に 書きこむ。
# mission.ts を 直したら、これを 実行してから push する。
#   powershell -ExecutionPolicy Bypass -File .\sync-mission.ps1
#
# なぜ 書きこむのか: リポジトリの .ts を 依存パッケージとして 読ませると、
# ブラウザに 古い 版が 残っている とき レッスン文と チェッカーの 版が ずれるため。
# customts に 入れておけば、レッスン文と いっしょに 必ず 同じ 版が 読まれる。

$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$utf8 = [System.Text.UTF8Encoding]::new($false)
$src = [System.IO.File]::ReadAllText((Join-Path $dir "mission.ts"), $utf8)
# 先頭の 説明コメント（/** ... */）は 入れない
$body = ([regex]'(?s)^\s*/\*\*.*?\*/\s*').Replace($src, '', 1).TrimEnd()

foreach ($f in Get-ChildItem (Join-Path $dir "game1-*.md")) {
    $t = [System.IO.File]::ReadAllText($f.FullName, $utf8)
    $m = [regex]::Match($t, '(?:mission|checker)\.start\((\d+)\)')
    if (-not $m.Success) { Write-Warning "$($f.Name): checker.start がない"; continue }
    $no = $m.Groups[1].Value
    $block = '```customts' + "`n" + $body + "`nchecker.start($no)`n" + '```'
    $t = ([regex]'(?s)```customts\n.*?\n```').Replace($t, $block.Replace('$', '$$'), 1)
    [System.IO.File]::WriteAllText($f.FullName, $t, $utf8)
    Write-Output "$($f.Name): checker.start($no)"
}
