const { exec } = require('child_process');

exports.runCLI = (repoUrl) => {
  return new Promise((resolve, reject) => {

    const cliPath = "C:\\Users\\musth\\Downloads\\devsetup\\devsetup\\devsetup.exe";

    exec(`"${cliPath}" ${repoUrl}`, (error, stdout, stderr) => {
      if (error) {
        console.error("CLI ERROR:", stderr);
        return reject(stderr);
      }
      resolve(stdout);
    });

  });
};