# Allocates a "slot" (1..99) per Orca worktree and offsets local ports with it, so several
# worktrees can run servers at the same time.
# Slots are shared with entourage-job-back (see scripts/orca-slots.sh): same key => same
# slot, so a front and a back worktree talk to each other. Set ORCA_PORT_KEY to force the
# key when the branch names differ.
# scripts/orca-worktree-cleanup.sh releases the slot when the worktree is deleted.

# shellcheck source=scripts/orca-slots.sh
. "$(dirname "$0")/orca-slots.sh"

if orca_slots_is_main_checkout; then
  echo "[orca-ports] main checkout: default ports kept"
  exit 0
fi

KEY=$(orca_slots_key)
orca_slots_allocate "$KEY" || exit 1
SLOT=$ORCA_SLOT
orca_slots_ports "$SLOT"
echo "[orca-ports] key '$KEY' -> slot $SLOT (front $FRONT_PORT, api $API_PORT)"

# --- repo-specific ---------------------------------------------------------------
set_env PORT "$FRONT_PORT"
set_env NEXT_PUBLIC_SERVER_URL "http://localhost:$FRONT_PORT"
set_env NEXT_PUBLIC_API_URL "http://localhost:$API_PORT"
