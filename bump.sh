#!/usr/bin/env bash
if [[ $2 == 'npm' ]]
then
	npm publish --tag "${3-latest}"
elif [[ $2 == 'gh' ]]
then
	gsed -n "/## $1/,/##/{/^## .*/d;/./,\$!d;p}" CHANGELOG.md > release-notes.md
	gh release create "$1" -F release-notes.md -t "$1" --verify-tag --latest="${3-true}"
	rm release-notes.md
else
	gsed -i -E "s/\"version\": \".+\"/\"version\": \"$1\"/" package.json
	node --run lint && node --run build && node --run test
	if [[ $? -eq 0 ]]
	then
		git add -A
		git commit -m "chore: bump version to $1"
		git push
		git tag "$1"
		git push origin "$1"
	fi
fi
