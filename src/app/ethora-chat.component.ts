import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  NgZone,
  OnChanges,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { Chat, XmppProvider, type IConfig } from '@ethora/chat-component';
import { createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';

/**
 * Angular wrapper around the Ethora React chat.
 *
 * Keep `config` referentially stable: create it once, not in a template
 * expression or getter. One chat per page, the chat state is global.
 */
@Component({
  selector: 'app-ethora-chat',
  standalone: true,
  template: '<div #host class="host"></div>',
  styles: [':host, .host { display: block; height: 100%; }'],
})
export class EthoraChatComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input({ required: true }) config!: IConfig;
  @Input() roomJID?: string;
  @ViewChild('host', { static: true }) host!: ElementRef<HTMLElement>;

  private readonly zone = inject(NgZone);
  private root?: Root;

  ngAfterViewInit(): void {
    this.root = createRoot(this.host.nativeElement);
    this.render();
  }

  ngOnChanges(): void {
    this.render();
  }

  ngOnDestroy(): void {
    this.root?.unmount();
  }

  private render(): void {
    // Outside the Angular zone, so chat sockets and timers do not trigger
    // change detection in the host app.
    this.zone.runOutsideAngular(() =>
      this.root?.render(
        createElement(XmppProvider, {
          config: this.config,
          children: createElement(Chat, {
            config: this.config,
            roomJID: this.roomJID,
          }),
        })
      )
    );
  }
}
