import { Component } from '@angular/core';
// Type-only import: a static value import would pull the whole chat into the
// initial bundle and defeat the @defer block below.
import type { IConfig } from '@ethora/chat-component';
import { EthoraChatComponent } from './ethora-chat.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EthoraChatComponent],
  template: `
    <header>
      <strong>Ethora chat in Angular</strong>
      @if (config) {
        <button type="button" (click)="signOut()">Sign out</button>
      } @else {
        <input #token type="password" placeholder="User JWT" autocomplete="off" />
        <button type="button" (click)="signIn(token.value)">Open chat</button>
      }
    </header>

    <main>
      @if (config) {
        @defer (on immediate) {
          <app-ethora-chat [config]="config" />
        } @loading {
          <p>Loading chat...</p>
        }
      } @else {
        <p>Paste a user JWT issued by your backend to open the chat.</p>
      }
    </main>
  `,
  styles: [
    `
      :host { display: flex; flex-direction: column; height: 100%; }
      header { display: flex; gap: 8px; align-items: center; padding: 8px 12px; border-bottom: 1px solid #ddd; }
      header input { flex: 1; max-width: 360px; }
      main { flex: 1; min-height: 0; }
      p { padding: 0 12px; }
    `,
  ],
})
export class AppComponent {
  config?: IConfig;

  signIn(token: string): void {
    if (!token.trim()) return;

    this.config = {
      baseUrl: 'https://api.chat.ethora.com/v1',
      xmppSettings: {
        devServer: 'wss://xmpp.chat.ethora.com/ws',
        host: 'xmpp.chat.ethora.com',
        conference: 'conference.xmpp.chat.ethora.com',
      },
      jwtLogin: { enabled: true, token: token.trim() },
      refreshTokens: { enabled: true },
    };
  }

  async signOut(): Promise<void> {
    const { logoutService } = await import('@ethora/chat-component');
    await logoutService.performLogout();
    this.config = undefined;
  }
}
