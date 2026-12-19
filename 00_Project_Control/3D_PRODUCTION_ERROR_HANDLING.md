# 3D Production Error Handling

## Stop conditions

Stop and report instead of retrying when:

- A Character ID is unknown or not in the 3D active queue.
- The reference checksum differs.
- The Character Brief or source register is missing.
- An estimate is blocked or cannot be verified.
- Meshy authentication or credit balance is unavailable.
- The approved operation list differs from the request.
- The approved amount differs from the estimate.
- A task is failed or its status is uncertain.
- A downloaded file does not exist or is not a valid GLB.
- A rigged model has no skin.
- An animated model has no clips.
- A version target already exists.

## Recovery

- Preserve the original task response and metadata.
- Create a new status or QC report.
- Never overwrite a failed or existing output.
- Never retry a paid task automatically.
- Re-create a fresh estimate after new approval or cost changes.
- Wait for the user before more production requests.
