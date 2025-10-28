const vscode = require('vscode');

function activate(context) {
  const dayStatus = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
  dayStatus.command = 'dayofweek.showDay';
  context.subscriptions.push(dayStatus);

  function updateDay() {
    const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    const today = new Date();
    dayStatus.text = `📅 ${days[today.getDay()]}`;
    dayStatus.show();
  }

  updateDay();
  
  const disposable = vscode.commands.registerCommand('dayofweek.showDay', () => {
    vscode.window.showInformationMessage(dayStatus.text);
  });

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};