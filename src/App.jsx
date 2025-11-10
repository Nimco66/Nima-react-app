import './App.css'
import Greeting from './components/Greeting';
import Header from './components/header';
import Counter from './components/counter';
import ThemeSwitcher from './components/ThemeSwitcher';
import Clicker from './components/clicker';
import Inputer from './components/inputer';
import InputExample from './components/inputer';
import WelcomeMessage from './components/WelcomeMessage';
import UncontrolledInput from './components/UncontrolledInput';


function App() {

  return (
    <div>
      <ThemeSwitcher />
      <Greeting name="Nima" surname="Guled" />
      <Header />
      <Clicker />
      <Counter />
      <InputExample />
      <WelcomeMessage />
      <UncontrolledInput/>

    </div>
  );
}

export default App
