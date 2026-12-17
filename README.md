# Проверка заявок в GitHub Actions

[![Node.js Project CI](https://github.com/Ziqu53/node-ci-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/Ziqu53/node-ci-lab/actions/workflows/ci.yml)

Лабораторная работа № 2. Программа на Node.js подсчитывает общее число заявок, количество выполненных и оставшихся в работе.

## Как запустить

Из корня репозитория выполните команды по порядку.

```sh
npm --prefix src ci
npm --prefix src start
make lint
make test
```

В Windows без Make используйте `npm --prefix src run lint` и `npm --prefix src test`.

## Что проверяет CI

GitHub Actions запускает задание `validate-and-test` для push в main или master и для pull request с этими целевыми ветками. За 15 минут задание должно установить зависимости по lock-файлу, проверить исходники через ESLint и выполнить два теста. Версии Ubuntu 22.04 и Node.js 18.x выбраны по заданию.

В [истории запусков](https://github.com/Ziqu53/node-ci-lab/actions/workflows/ci.yml) можно проследить, как проверка реагирует на синтаксическую ошибку и последующее исправление.
