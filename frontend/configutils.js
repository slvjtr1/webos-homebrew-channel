var repositoryBaseURL = 'https://repo.webosbrew.org/api/apps.json';
var repositoryNonfreeBaseURL = 'https://repo.webosbrew.org/api/non-free/apps.json';
var repositoryBetaBaseURL = 'https://api.github.com/repos/webosbrew/webos-homebrew-channel/releases';

function getConfig() {
  var repositoriesConfig = {
    repositories: [],
    disableDefault: false,
    enableNonfree: false,
    enableBeta: false,
  };

  var storedConfig = window.localStorage['repositoriesConfig'];

  if (storedConfig === undefined) {
    return repositoriesConfig;
  }

  try {
    var parsed = JSON.parse(storedConfig);
    if (parsed.disableDefault !== undefined)
      repositoriesConfig.disableDefault = parsed.disableDefault;
    if (parsed.repositories !== undefined)
      repositoriesConfig.repositories = parsed.repositories;
    if (parsed.enableNonfree !== undefined)
      repositoriesConfig.enableNonfree = parsed.enableNonfree;
    if (parsed.enableBeta !== undefined)
      repositoriesConfig.enableBeta = parsed.enableBeta;
  } catch (err) {
    console.warn('Config load failed:', err);
  }

  return repositoriesConfig;
}

function getRepositories() {
  try {
    var repositoriesConfig = getConfig();
    var repos = repositoriesConfig.repositories.map(function (repo) { return repo.url; });
    if (!repositoriesConfig.disableDefault) repos.push(repositoryBaseURL);
    if (repositoriesConfig.enableNonfree) repos.push(repositoryNonfreeBaseURL);
    if (repositoriesConfig.enableBeta) repos.push(repositoryBetaBaseURL);
    return repos;
  } catch (err) {
    console.warn(err);
    return [repositoryBaseURL];
  }
}

function setConfig(config) {
  window.localStorage['repositoriesConfig'] = JSON.stringify(config);
  console.info(window.localStorage['repositoriesConfig']);
}

module.exports = {
  repositoryBaseURL: repositoryBaseURL,
  repositoryBetaBaseURL: repositoryBetaBaseURL,

  getRepositories: getRepositories,
  getConfig: getConfig,
  setConfig: setConfig,
};
