# PencilTests

[![Buy Me a Coffee](docs/assets/github/buy-me-a-coffee.svg)](https://buymeacoffee.com/osintech)

**How would you test a pencil with an eraser at one end?**

[Read in English](https://pencils.osintech.dev/) · [Read in Russian](https://pencils.osintech.dev/ru.html) · [Original on Habr](https://habr.com/ru/post/193902/)

This one comes from deep in the archives. I wrote it as a joke in 2013 after a QA interview. I wanted to hand in something the interviewer would remember. By the time I finished, my test plan covered everything from a loose eraser to a pencil in zero gravity.

Years later, I was interviewing a QA candidate when she asked me, “Maxim, did you write that pencil article on Habr?”

“Yes.”

“We used it to train junior testers.”

I wrote it for fun. I’m not a professional tester, and I never expected it to become teaching material. By the time I archived it, the article had passed 300,000 views.

— Maxim Marshak · [OSINTech](https://osintech.dev/)

## Archive

The [PDF](PencilTests.pdf) and [MHT snapshot](PencilTests.mht) preserve the Russian publication from September 16, 2013. The web edition includes a lightly edited Russian text, an English adaptation and all 16 illustrations from the article. The stress tests are jokes. Please leave the chainsaw in the shed.

## Local preview

Run `python3 -m http.server 8000 --directory docs` from the repository root and open [localhost:8000](http://localhost:8000/). The two HTML files are the editable sources. Keep their section IDs aligned so language changes preserve the reading position.

GitHub Pages serves `main:/docs`. For a release, update [VERSION](VERSION), both footers and the [changelog](CHANGELOG.md), then tag the commit as `vMAJOR.MINOR.PATCH`. See the [task list](TODO.md).
