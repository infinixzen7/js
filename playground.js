const playground = {
  runCode: (code, exerciseValidator) => {
    const originalLog = console.log;
    const logs = [];
    console.log = (...args) => {
      logs.push(args.map(arg => {
        if (typeof arg === 'object') {
          return JSON.stringify(arg);
        }
        return String(arg);
      }).join(' '));
      // Still log to native dev tools console
      originalLog.apply(console, args);
    };

    let result = undefined;
    let error = null;
    try {
      // Evaluate the code
      result = eval(code);
    } catch (e) {
      error = e.message;
    } finally {
      // Restore console.log
      console.log = originalLog;
    }

    let isSuccess = false;
    if (!error && exerciseValidator) {
      try {
        isSuccess = exerciseValidator(result, logs);
      } catch (err) {
        isSuccess = false;
      }
    }

    return {
      success: !error,
      logs: logs,
      returnValue: result,
      error: error,
      passedExercise: isSuccess
    };
  }
};

window.playground = playground;
