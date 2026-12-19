# 3D Production Controller

The controller is implemented in `scripts/3d-production.mjs`. It is a local, approval-gated system that validates character eligibility, estimates Meshy work, records one-time budget approval, and blocks paid execution until a complete request and explicit approval exist.

## Safety boundaries

- Setup, tests, preflight, estimates, status, validation, and reports are non-billable.
- The controller does not install Meshy, authenticate Meshy, create API keys, or read credential stores.
- Paid generation, rigging, and animation are not implemented by this setup controller.
- Approval applies only to one request, one exact Character ID list, one exact operation list, and one approved credit amount.
- No old approval can authorize a new request.
- Failed or uncertain Meshy tasks are never automatically retried.
- Existing GLBs and approved references are never overwritten.

## Core data

- Master catalog: `00_Project_Control/Character_Master_List.json`
- Approved references: `00_Project_Control/Character_Reference_Completed_Queue.json`
- Active 3D queue: `00_Project_Control/Character_3D_Active_Queue.json`
- Deferred 3D queue: `00_Project_Control/Character_3D_Deferred_Queue.json`
- Completed 3D queue: `00_Project_Control/Character_3D_Completed_Queue.json`
- Controller configuration: `project_config/3d-production.json`

Requests are stored under `00_Project_Control/3D_Production_Requests/<REQUEST_ID>/`.
