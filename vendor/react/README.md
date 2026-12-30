# Lsong React-compatible runtime

Core runtime files copied unchanged from the local checkout of
https://lsong.org/scripts/react/ (Preact 11.0.2 and HTM 3.1.1).
The public shared entry adds reusable hooks and components; Why Lab only
needs the underlying rendering, hooks and template exports, so this local
entry re-exports that core. Pinning these files keeps installed/offline
sessions functional without an external runtime dependency.
