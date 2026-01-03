# WOGD JUCE Template - Angular GUI

Angular 18+ GUI frontend for the WOGD JUCE Template audio plugin.

## Features

- 🎸 **WebView2 Integration**: Direct communication with JUCE plugin via native message passing
- ⚡ **Standalone Mode**: Runs independently in dev server using Angular CLI
- 🎨 **Modern UI**: Responsive design with CSS styling
- 🔄 **Real-time Communication**: RxJS-based plugin service for reactive state management
- 📦 **Production Ready**: Optimized build output for plugin integration

## Prerequisites

- Node.js 18+ and npm
- Angular CLI (`npm install -g @angular/cli`)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm start
# or
npm run dev
```

The dev server runs on **http://localhost:4200**

### Build for Production

```bash
npm run build
```

Build output will be in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── app.ts              # Main component with plugin integration
│   ├── app.html            # Component template
│   ├── plugin.service.ts   # WebView2 communication service (RxJS)
│   └── app.config.ts       # Angular application config
├── index.html              # Entry HTML
└── main.ts                 # Application bootstrap
```

## Plugin Communication

The `PluginService` handles all communication with the JUCE plugin:

```typescript
import { PluginService } from './app/plugin.service';

constructor(private pluginService: PluginService) {}

ngOnInit() {
  // Check if running in WebView2
  if (this.pluginService.isInWebView2()) {
    console.log('Running inside JUCE plugin');
  }

  // Subscribe to messages from plugin
  this.pluginService.onMessage().subscribe((message) => {
    console.log('Received from plugin:', message);
  });

  // Send message to plugin
  this.pluginService.sendMessage({ type: 'test', data: 'Hello Plugin!' });
}
```

## WebView2 API

The plugin provides the `window.__JUCE__.backend` API:

- `backend.emitEvent(eventName, data)` - Send message to C++ side
- JavaScript event listeners receive messages from C++

The `PluginService` wraps this API with RxJS observables for reactive programming.

## Development Workflow

1. **Standalone Development**: Use `npm start` to develop UI independently
2. **Plugin Integration**: The same code automatically detects WebView2 and connects to the plugin
3. **Hot Reload**: Changes are reflected immediately in the dev server

## Configuration

The plugin reads configuration from `package.json`:

- `name` - Used as plugin title
- `version` - Synced with plugin version
- `description` - Plugin description

## Integration with JUCE Plugin

This GUI is designed as a **git submodule** in the JUCE template:

```bash
# In your plugin project
git submodule add https://github.com/artqcid/wogd-juce-template-gui-angular.git gui
git submodule update --init --recursive
```

The plugin's CMake build automatically:
- Builds the Angular app (`npm run build`)
- Embeds `dist/` contents into the binary
- Loads it in WebView2

## Scripts

- `npm start` - Start development server (port 4200)
- `npm run dev` - Alias for `npm start`
- `npm run build` - Production build
- `npm test` - Run unit tests
- `npm run watch` - Build in watch mode

## Technology Stack

- **Angular 18+** - Modern web framework
- **TypeScript** - Type-safe development
- **RxJS** - Reactive programming
- **WebView2** - Native plugin integration
- **Angular CLI** - Fast build tooling

## License

See LICENSE file in the main template repository.
