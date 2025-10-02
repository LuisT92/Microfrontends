import { Component, OnInit, OnDestroy, ViewChild, ElementRef, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div style="width: 100%; height: 100vh; margin: 0; padding: 0;">
      <div #dashboardContainer style="width: 100%; height: 100%;"></div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100vh;
      margin: 0;
      padding: 0;
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  @ViewChild('dashboardContainer', { static: true })
  dashboardContainer!: ElementRef;

  private root: any;

  private loadRemoteEntry(): Promise<void> {
    return new Promise((resolve, reject) => {
      const existingScript = document.querySelector('script[src="http://localhost:8080/static/remoteEntry.js"]');
      
      if (existingScript) {
        console.log('✅ remoteEntry.js ya está cargado');
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'http://localhost:8080/static/remoteEntry.js';
      script.type = 'text/javascript';
      script.async = true;

      script.onload = () => {
        console.log('✅ remoteEntry.js cargado exitosamente');
        resolve();
      };

      script.onerror = (error) => {
        console.error('❌ Error al cargar remoteEntry.js:', error);
        reject(new Error('Failed to load remote entry from http://localhost:8080/static/remoteEntry.js'));
      };

      document.head.appendChild(script);
    });
  }

  async ngOnInit() {
    try {
      console.log('🔄 Cargando Dashboard...');
      
      // Cargar el remoteEntry.js directamente
      await this.loadRemoteEntry();
      
      // Pequeño delay para que el script se ejecute
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Obtener el container de modernjs
      const modernjs = (window as any).modernjs;
      
      if (!modernjs) {
        throw new Error('modernjs container no está disponible. Verifica que http://localhost:8080/static/remoteEntry.js esté cargado.');
      }
      
      console.log('✅ Container modernjs encontrado');
      
      // Inicializar el container si es necesario
      if (modernjs.init && typeof modernjs.init === 'function') {
        await modernjs.init({});
      }
      
      // Obtener el módulo Dashboard
      const Dashboard = await modernjs.get('./Dashboard');
      const DashboardModule = await Dashboard();
      const DashboardComponent = DashboardModule.default || DashboardModule;
      
      console.log('✅ Dashboard module cargado:', DashboardComponent);
      
      // Obtener React y ReactDOM del window
      const React = (window as any).React;
      const ReactDOM = (window as any).ReactDOM;

      console.log('React disponible:', !!React);
      console.log('ReactDOM disponible:', !!ReactDOM);

      if (!React || !ReactDOM) {
        throw new Error('React o ReactDOM no están disponibles en window.');
      }

      // Renderizar el componente React
      const container = this.dashboardContainer.nativeElement;
      
      if (ReactDOM.createRoot) {
        console.log('Usando React 18 createRoot API');
        this.root = ReactDOM.createRoot(container);
        this.root.render(React.createElement(DashboardComponent));
      } else {
        console.log('Usando React 17 render API');
        ReactDOM.render(React.createElement(DashboardComponent), container);
      }

      console.log('✅ Dashboard de React cargado exitosamente en Angular');
    } catch (error) {
      console.error('❌ Error completo:', error);
      console.error('❌ Stack trace:', (error as any).stack);
      
      // Mostrar mensaje de error amigable
      const container = this.dashboardContainer.nativeElement;
      container.innerHTML = `
        <div style="display: flex; justify-content: center; align-items: center; height: 100vh; padding: 2rem; text-align: center; background: #f7fafc;">
          <div style="max-width: 600px;">
            <h2 style="color: #e53e3e; margin-bottom: 1rem;">⚠️ Error al cargar el Dashboard</h2>
            <p style="color: #4a5568; margin-bottom: 1.5rem;">
              Asegúrate de que <strong>config-root</strong> (puerto 3051) y <strong>client-modernjs</strong> (puerto 8080) estén corriendo.
            </p>
            <div style="background: #fff5f5; padding: 1rem; border-radius: 8px; border: 1px solid #feb2b2; text-align: left; overflow: auto; max-height: 300px;">
              <strong style="color: #c53030;">Error:</strong>
              <pre style="margin-top: 0.5rem; color: #742a2a; font-size: 0.875rem;">${error}</pre>
            </div>
            <div style="margin-top: 1.5rem; padding: 1rem; background: #ebf8ff; border-radius: 8px; border: 1px solid #90cdf4;">
              <strong style="color: #2c5282;">Pasos para solucionar:</strong>
              <ol style="text-align: left; color: #2d3748; margin-top: 0.5rem; padding-left: 1.5rem;">
                <li>Ejecuta: <code style="background: #fff; padding: 2px 6px; border-radius: 4px;">cd config-root && npm run dev</code></li>
                <li>Ejecuta: <code style="background: #fff; padding: 2px 6px; border-radius: 4px;">cd client-modernjs && npm run dev</code></li>
                <li>Recarga esta página (F5)</li>
              </ol>
            </div>
          </div>
        </div>
      `;
    }
  }

  ngOnDestroy() {
    // Limpiar el contenedor React
    if (this.root) {
      this.root.unmount();
    } else if (this.dashboardContainer) {
      const container = this.dashboardContainer.nativeElement;
      const ReactDOM = (window as any).ReactDOM;
      if (container && ReactDOM && ReactDOM.unmountComponentAtNode) {
        ReactDOM.unmountComponentAtNode(container);
      }
    }
  }
}
