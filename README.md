This project is a React web application template using Vite as the build tool.

## Setup

Follow these steps to get the project running locally:

1) Install Bun (if not already installed)
	- See https://bun.sh for installation instructions

2) Environment variables
	- Duplicate `.env.sample` to `.env`
	- Adjust values as needed

3) Install dependencies
	- Run `bun install`

## Available Scripts

In the project directory, you can run:

### `bun run start`

Runs the app in the development mode.<br />
Open [http://localhost:4000](http://localhost:4000) to view it in the browser.

The page will reload if you make edits.<br />
You will also see any lint errors in the console.

### `bun run test:e2e`

Launches the test runner.<br />
App must be running at port 4000.

### `bun run build`

Builds the app for production to the `dist/public` folder.<br />
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.<br />
Your app is ready to be deployed!

### `bun run lint`

Runs biome lint verification. It doesn't fix any lint errors.
You can run `bun run lint:fix` to automatically fix any fixable errors by biome.

## Storybook

Component documentation and isolated development are handled with Storybook.

- Start Storybook locally: `bun run storybook` (opens on http://localhost:6006)
- Build static Storybook: `bun run build-storybook`


## Updating GraphQL Schemas

If you're using GraphQL and needs to add or update a query/mutation follow these instructions:
- Ensure the `const GRAPHQL_ENDPOINT` on `scripts/codegen.js` is set properly
- Add/update a `.graphql` file on `src/app/data/graphql`
- run `$ bun run schema`

## Learn More

To learn React, check out the [React documentation](https://reactjs.org/).


## Form Field default value

There is an object used to pick the default value based on FormField children element.

The object consist in a Record of Inputs displayName and valid default value.

If needed, DefaultValues object in form-field.component.tsx can be edited to include new or different value.
