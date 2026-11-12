scss/
├── main.scss                    # Entry point (importa tudo)
├── abstracts/
│   ├── _variables.scss         # :root — tokens de design
│   └── _mixins.scss             # (opcional) scrollbar, focus-ring
├── base/
│   ├── _reset.scss              # reduced-motion, normalizações
│   └── _typography.scss         # (opcional)
├── layout/
│   ├── _container.scss          # .container-sidebar-lens + body
│   ├── _sidebar.scss            # #sidebar, #quicktools-toggler
│   └── _toast-stack.scss        # .gl-toast-stack (posicionamento)
├── components/
│   ├── _tile.scss               # .gl-tile
│   ├── _message.scss            # .gl-message
│   ├── _toast.scss              # .gl-toast + keyframes
│   ├── _button.scss             # .gl-btn
│   ├── _branch-list.scss        # .gl-branch-*
│   ├── _loading.scss            # .gl-loading + @keyframes spin
│   ├── _status-badge.scss       # .gl-status--*
│   ├── _changes.scss            # .gl-changes-* (nova seção)
│   ├── _commit-list.scss        # .gl-commit-*
│   ├── _author-form.scss        # .gl-author-form + .gl-input
│   └── _commit-form.scss        # .gl-commit-form + .gl-commit-message
└── utilities/
    └── _helpers.scss            # .gl-not-a-repo

"utilities/helpers";