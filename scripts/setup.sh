#/user/bin/env bash
echo "Running structure check..."
[ -d src ] && echo "src exists" || echo "src missing"
[ -d tests ] && echo "tests exists" || echo "tests missing"

echo "Checking docs folder..."
[ - d docs ] && echo "docs exists" || echo "docs missing"
[ -f docs/resources.md ] && echo "resources.md exists" || echo "resources.md missing"
[ -f src/exercises/001_hello_world.html] && echo "Exercise 001 exist" || echo "Exercise 001 missing"
