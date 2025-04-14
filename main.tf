provider "azurerm" {
  features {}

  subscription_id = "your_subscription_id"
}

variable "acr_username" {}
variable "acr_password" {}

resource "azurerm_resource_group" "rg" {
  name     = "nextjs-azure-rg"
  location = "West US"
}

resource "azurerm_container_registry" "acr" {
  name                = "nextjsacr123"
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
      docker_registry_url      = "https://${azurerm_container_registry.acr.login_server}"
      docker_registry_username = var.acr_username
      docker_registry_password = var.acr_password
    }
  }

  app_settings = {
    "WEBSITES_PORT" = "3000"
  }
}























