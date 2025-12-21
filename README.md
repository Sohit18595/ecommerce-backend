## Intro to the Project

This is the backend for the [ecommerce-project](https://github.com/SuperSimpleDev/ecommerce-project).

- 95% of the code was generated with AI.

## Video Tutorials

**Part 1 - Create the Backend:** https://youtu.be/vBprybSmJs8

## Set up this backend

1. Make sure you have NodeJS installed (version 22+). If not, [click here to install](https://nodejs.org/).
2. Download this code by clicking the green `Code` button (in the top-right) > Click `Download Zip`.
3. Unzip the code. On Windows, right-click the zip file > `Extract All`. On Mac, double-click the zip file.
4. Open this code in VSCode.
5. At the top menu of VSCode, click `Terminal` > `New Terminal`.
6. In the Terminal, run `npm install`, and run `npm run dev`.

## Troubleshooting

If you run into issues, see the [troubleshooting steps](troubleshooting.md).

## Middleware used

- **CORS:** Enabled via `cors` to allow cross-origin requests from the frontend.
- **JSON body parser:** `express.json()` to parse JSON request bodies.
- **Helmet:** Adds basic security-related HTTP headers.
- **Compression:** Response compression for improved network performance.
- **Rate limiting:** Basic `express-rate-limit` setup to limit clients to 100 requests per 15 minutes.
- **Validation:** `express-validator` used in route handlers to validate incoming request bodies and params.
- **Validation:** `express-validator` used with reusable validators in `middlewares/validators.js`.

Validators and usage:

- `validateCartItemCreate`: validates `productId` and `quantity` for `POST /api/cart-items`.
- `validateCartItemUpdate`: validates path `productId` and optional `quantity` and `deliveryOptionId` for `PUT /api/cart-items/:productId`.
- `validateCartItemDelete`: validates path `productId` for `DELETE /api/cart-items/:productId`.
- `validateOrderParam`: validates path `orderId` for `GET /api/orders/:orderId`.
- `validateProductQuery`: validates optional `search` query on `GET /api/products`.
