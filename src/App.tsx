import React from 'react';
import { CuidaBemProvider, useCuidaBem } from './context/CuidaBemContext';
import { EnvironmentBar } from './components/shared/EnvironmentBar';
import { WebLoginScreen } from './components/web/WebLoginScreen';
import { WebVincularIdosoScreen } from './components/web/WebVincularIdosoScreen';
import { WebPainelScreen } from './components/web/WebPainelScreen';
import { WebCadastroIdosoScreen } from './components/web/WebCadastroIdosoScreen';
import { WebReceitasScreen } from './components/web/WebReceitasScreen';
import { WebSinaisScreen } from './components/web/WebSinaisScreen';
import { WebPlantaoScreen } from './components/web/WebPlantaoScreen';
import { WebCuidadorDosesScreen } from './components/web/WebCuidadorDosesScreen';
import { WebCuidadorSinaisScreen } from './components/web/WebCuidadorSinaisScreen';
import { WebIdosoMedicacaoScreen } from './components/web/WebIdosoMedicacaoScreen';
import { WebIdosoHistoricoScreen } from './components/web/WebIdosoHistoricoScreen';
import { WebRelatorioScreen } from './components/web/WebRelatorioScreen';
import { MobileLoginScreen } from './components/mobile/MobileLoginScreen';
import { MobileVincularIdosoScreen } from './components/mobile/MobileVincularIdosoScreen';
import { MobileMenuScreen } from './components/mobile/MobileMenuScreen';
import { MobileIdosoMedicacaoScreen } from './components/mobile/MobileIdosoMedicacaoScreen';
import { MobileIdosoHistoricoScreen } from './components/mobile/MobileIdosoHistoricoScreen';
import { MobileGestorPainelScreen } from './components/mobile/MobileGestorPainelScreen';
import { MobileCadastroIdosoScreen } from './components/mobile/MobileCadastroIdosoScreen';
import { MobileReceitasScreen } from './components/mobile/MobileReceitasScreen';
import { MobileSinaisScreen } from './components/mobile/MobileSinaisScreen';
import { MobileRelatorioScreen } from './components/mobile/MobileRelatorioScreen';
import { MobileCuidadorProntuarioScreen } from './components/mobile/MobileCuidadorProntuarioScreen';
import { MobileCuidadorDosesScreen } from './components/mobile/MobileCuidadorDosesScreen';
import { MobileCuidadorSinaisScreen } from './components/mobile/MobileCuidadorSinaisScreen';

function CuidaBemRouter() {
  const { screen } = useCuidaBem();

  const renderScreen = () => {
    switch (screen) {
      case 'web-login':
        return <WebLoginScreen />;
      case 'web-vincular-idoso':
        return <WebVincularIdosoScreen />;
      case 'web-painel':
        return <WebPainelScreen />;
      case 'web-cadastro-idoso':
        return <WebCadastroIdosoScreen />;
      case 'web-receitas':
        return <WebReceitasScreen />;
      case 'web-sinais':
        return <WebSinaisScreen />;
      case 'web-plantao':
        return <WebPlantaoScreen />;
      case 'web-cuidador-doses':
        return <WebCuidadorDosesScreen />;
      case 'web-cuidador-sinais':
        return <WebCuidadorSinaisScreen />;
      case 'web-idoso-medicacao':
        return <WebIdosoMedicacaoScreen />;
      case 'web-idoso-historico':
        return <WebIdosoHistoricoScreen />;
      case 'web-relatorio':
        return <WebRelatorioScreen />;
      case 'mobile-login':
        return <MobileLoginScreen />;
      case 'mobile-vincular-idoso':
        return <MobileVincularIdosoScreen />;
      case 'mobile-menu':
        return <MobileMenuScreen />;
      case 'mobile-idoso-medicacao':
        return <MobileIdosoMedicacaoScreen />;
      case 'mobile-idoso-historico':
        return <MobileIdosoHistoricoScreen />;
      case 'mobile-gestor-painel':
        return <MobileGestorPainelScreen />;
      case 'mobile-cadastro-idoso':
        return <MobileCadastroIdosoScreen />;
      case 'mobile-receitas':
        return <MobileReceitasScreen />;
      case 'mobile-sinais':
        return <MobileSinaisScreen />;
      case 'mobile-relatorio':
        return <MobileRelatorioScreen />;
      case 'mobile-cuidador-prontuario':
        return <MobileCuidadorProntuarioScreen />;
      case 'mobile-cuidador-doses':
        return <MobileCuidadorDosesScreen />;
      case 'mobile-cuidador-sinais':
        return <MobileCuidadorSinaisScreen />;
      default:
        return <WebPainelScreen />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-light-surface text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface flex flex-col">
      <EnvironmentBar />
      <div className="flex-1">{renderScreen()}</div>
    </div>
  );
}

export default function App() {
  return (
    <CuidaBemProvider>
      <CuidaBemRouter />
    </CuidaBemProvider>
  );
}
