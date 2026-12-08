# Green Lens

## Project Overview

Green Lens is an innovative project designed to generate QR codes that provide detailed environmental analysis of products, such as carbon footprint and other ecological impacts. By scanning the QR codes, users can access comprehensive information about the environmental performance of products, helping consumers make more sustainable choices.

## Features

- **QR Code Generation**: Easily generate unique QR codes for products.
- **Environmental Analysis**: Provide detailed information on the carbon footprint and other environmental metrics of products.
- **User-Friendly Interface**: Simple and intuitive interface for generating and scanning QR codes.
- **Real-Time Data**: Access up-to-date environmental data to ensure accurate analysis.

## Getting Started

### Installation

1. Clone the repository:
    ```bash
    git clone https://github.com/KevinMenpara/Green-lens.git
    cd green-lens
    ```
### Usage

1. **Generate QR Code**: Enter the product details and environmental data into the form and click "Generate QR Code."
2. **Scan QR Code**: Use a QR code scanner to scan the generated code and view the environmental analysis.


## Configuration

The app reads its secrets from environment variables. Copy `.env.example` and set `MONGO_URI` and `QR_CODE_API_TOKEN` in your shell or hosting provider. Never commit real values.
