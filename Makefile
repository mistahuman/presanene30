.PHONY: install dev build run lint clean help

install: ## install dependencies
	npm install

dev: ## dev server
	npm run dev

build: ## static build into build/
	npm run build

run: build ## serve the static build
	npm run preview

lint: ## type check
	npm run check

clean: ## remove build output
	rm -rf build .svelte-kit

help:
	@grep -E '^[a-z]+:.*##' Makefile | sed 's/:.*##/\t/'
