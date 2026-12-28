# Demo only: planted misconfigurations for the scan. Never applied.
resource "aws_s3_bucket" "invoices" {
  bucket = "centurion-demo-invoices"
}

resource "aws_s3_bucket_acl" "invoices" {
  bucket = aws_s3_bucket.invoices.id
  acl    = "public-read"
}

resource "aws_security_group" "worker" {
  name = "worker"

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}
