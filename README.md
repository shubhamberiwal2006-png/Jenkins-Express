# Workshop express — Jenkins CI/CD

This repository is one component of the AWS Jenkins CI/CD assignment.
The Jenkinsfile checks out source, installs dependencies, runs tests,
deploys a versioned release on the configured EC2 host, restarts the
corresponding systemd service, and verifies its health endpoint.
Use the common setup scripts in the assignment ZIP to prepare the host.

## Webhook verification

A push to the main branch is intended to trigger the corresponding Jenkins pipeline. Confirm the automatic build cause, stage results, and deployment health in Jenkins.
