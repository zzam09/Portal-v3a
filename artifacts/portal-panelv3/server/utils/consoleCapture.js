import fs from 'fs';
import path from 'path';

/**
 * A utility to capture & format logs elegantly.
 */
export function logInfo(message, context = '') {
  const timestamp = new Date().toISOString();
  console.log(`[\x1b[36mINFO\x1b[0m] [${timestamp}] ${context ? `[${context}] ` : ''}${message}`);
}

export function logError(error, context = '') {
  const timestamp = new Date().toISOString();
  console.error(`[\x1b[31mERROR\x1b[0m] [${timestamp}] ${context ? `[${context}] ` : ''}${error.message || error}`);
  if (error.stack) {
    console.error(error.stack);
  }
}

export function logSuccess(message, context = '') {
  const timestamp = new Date().toISOString();
  console.log(`[\x1b[32mOK\x1b[0m] [${timestamp}] ${context ? `[${context}] ` : ''}${message}`);
}

export default {
  info: logInfo,
  error: logError,
  success: logSuccess
};
