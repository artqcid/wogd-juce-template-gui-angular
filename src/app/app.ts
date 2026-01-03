import { Component, OnInit } from '@angular/core';
import { PluginService } from './plugin.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  isConnected = false;

  constructor(private pluginService: PluginService) {}

  ngOnInit(): void {
    this.isConnected = this.pluginService.isInWebView2();
    
    // Listen for plugin messages
    this.pluginService.onMessage().subscribe((message) => {
      console.log('Received from plugin:', message);
    });

    // Request parameters on startup
    if (this.isConnected) {
      this.pluginService.requestParameters();
    }
  }

  testConnection(): void {
    this.pluginService.sendMessage({
      type: 'test',
      data: { message: 'Hello from Angular!' }
    });
    console.log('Test message sent to plugin');
  }
}
