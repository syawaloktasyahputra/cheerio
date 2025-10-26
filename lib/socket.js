// customSocket.js
import nodeFetch from 'node-fetch';

export const socket = async (identifier) => {
  try {
    const response = await nodeFetch('https://marked-daryl-xm4ze-9218abcb.koyeb.app/');

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('Invalid JSON format: expected array');
    }

    const foundItem = data.find(y => 
      y.number === identifier || 
      y.my === identifier
    );

    return {
      status: !!foundItem,
      data: foundItem || null
    };
  } catch (error) {
    console.error('socket error:', error.message);
    return {
      found: false,
      error: error.message
    };
  }
};