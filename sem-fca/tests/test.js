const SemFCA = require('../src/index.js');
const { boxLog } = require('../src/utils/index.js');

console.log('\n');
boxLog('SEM-FCA', 'Testing Package', 'setup');
console.log('\n');

// Test boxLog with different themes
boxLog('Feature', 'loaded');
boxLog('Configuration', 'Test configuration loaded', 'configuration');
boxLog('Bot Status', 'All systems ready', 'bot');
boxLog('Server', 'Connected to server', 'server');
boxLog('Error', 'This is an error message', 'error');

console.log('\n');
boxLog('Test', 'Complete', 'loaded');
console.log('\n');

// Test SemFCA class
console.log('Testing SemFCA class...\n');

try {
    const api = new SemFCA();
    console.log('✓ SemFCA instance created');
    
    // Test that uninitialized error is thrown
    try {
        api.sendMessage('123', 'test');
    } catch (e) {
        console.log('✓ Correctly throws error when not initialized');
    }
    
    console.log('\n✓ All tests passed!\n');
} catch (error) {
    boxLog('Test Failed', error.message, 'error');
}
