provider "azurerm" {
  features {}
}

resource "azurerm_resource_group" "rg" {
  name     = "nextjs-azure-rg"
  location = "West US"
}

resource "azurerm_container_registry" "acr" {
  name                = "your_username_here"
  resource_group_name = azurerm_resource_group.rg.name
  location            = azurerm_resource_group.rg.location
  sku                 = "Basic"
  admin_enabled       = true
}

resource "azurerm_app_service_plan" "example" {
  name                = "nextjs-service-plan"
  location            = azurerm_resource_group.rg.location
  resource_group_name = azurerm_resource_group.rg.name
  kind                = "Linux"
  reserved            = true

  sku {
    tier = "Basic"
    size = "B1"
  }
}

resource "azurerm_linux_web_app" "example" {
  name                = "nextjs-azure-app"
  location            = azurerm_resource_group.rg.location
  resource_group_name = azurerm_resource_group.rg.name
  service_plan_id     = azurerm_app_service_plan.example.id

  site_config {
    application_stack {
      docker_image_name        = "nextjs-app:latest"
      docker_registry_url      = "https://your_username_here.azurecr.io"
      docker_registry_username = "your_username_here"
      docker_registry_password = "your_password_here"
    }
  }

  app_settings = {
    "DOCKER_REGISTRY_SERVER_URL"      = "https://${azurerm_container_registry.acr.login_server}"
    "DOCKER_REGISTRY_SERVER_USERNAME" = "your_username_here"
    "DOCKER_REGISTRY_SERVER_PASSWORD" = "your_password_here"
    "WEBSITES_PORT"                   = "3000" # Assuming your Next.js app runs on port 3000
  }
}






















