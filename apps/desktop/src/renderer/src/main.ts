import { mount } from 'svelte';
import './index.css';
import App from './App.svelte';

const appElement = document.getElementById('app');

if (appElement) {
  mount(App, {
    target: appElement,
  });
}

export default appElement;
