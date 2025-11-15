#!/user/bin/env bash
echo "Running Dev Environment Check..."
for cmd in git node npm; do
    if command -v $cmd >/dev/null 2>&1; then
        echo "$cmd found: $($cmd --version)"
    else
        echo "$cmd missing"
    fi
done