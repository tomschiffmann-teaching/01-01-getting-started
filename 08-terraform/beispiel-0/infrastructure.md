# Infrastructure Sketch – beispiel-0

Generated from `main.tf`.

## Architecture

```mermaid
flowchart LR
    dev["👩‍💻 Developer<br/>terraform CLI >= 1.10"]
    creds[["AWS credentials<br/>AWS_ACCESS_KEY_ID<br/>AWS_SECRET_ACCESS_KEY"]]
    provider["Provider<br/>hashicorp/aws ~> 6.0"]
    state[("terraform.tfstate<br/>(local backend)")]

    subgraph aws["☁️ AWS Cloud"]
        subgraph region["Region: us-east-1"]
            vpc["aws_vpc.main<br/>Name: unser-erstes-terraform-vpc<br/>CIDR: 10.0.0.0/16<br/>DNS hostnames: enabled"]
        end
    end

    dev -->|init / plan / apply / destroy| provider
    creds -.->|env vars| provider
    provider -->|creates / manages| vpc
    dev <-->|reads / writes| state
```

## Resources

| Terraform address | Type      | Key settings                                                        |
|-------------------|-----------|---------------------------------------------------------------------|
| `aws_vpc.main`    | `aws_vpc` | `cidr_block = 10.0.0.0/16`, `enable_dns_hostnames = true`, tag `Name = unser-erstes-terraform-vpc` |

## Notes

- The VPC is empty: no subnets, internet gateway, route tables or security groups are defined yet.
- State is stored locally (`terraform.tfstate`); no remote backend is configured.
