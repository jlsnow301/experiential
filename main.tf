
provider "google" {
  project = "your_project_id"
  region  = "us-central1"
}

resource "google_cloud_run_service" "nextjs-app" {
  name     = "nextjs-app"
  location = "us-central1"

  template {
    spec {
      containers {
        image = "us-central1-docker.pkg.dev/your_project_id/nextjs-repo/nextjs-app:latest"

        ports {
          container_port = 8080
        }

        env {
          name  = "DATABASE_URL"
          value = "your_database_url"
        }
      }
    }
  }

  traffic {
    percent         = 100
    latest_revision = true
  }
}


resource "google_project_iam_member" "cloud_run_invoker" {
  project = "your_project_id"
  role    = "roles/run.invoker"
  member  = "user:your_user_email"
}
