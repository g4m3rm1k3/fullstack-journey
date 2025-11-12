#/user/bin/env bash
echo "Running structure check..."
[ -d src ] && echo "src exists" || echo "src missing"
[ -d tests ] && echo "tests exists" || echo "tests missing"
