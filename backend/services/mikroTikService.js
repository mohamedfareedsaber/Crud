const MikroNode = require('mikronode-ng');
const { decryptText } = require('../utils/crypto');

class MikroTikService {
  constructor(router) {
    this.router = router;
    this.password = decryptText(router.encryptedPassword, process.env.CREDENTIAL_SECRET);
  }

  async _withConn(work) {
    const api = new MikroNode(this.router.host, this.router.port);
    const conn = await api.connect(this.router.username, this.password);
    const channel = conn.openChannel();
    try {
      return await work(channel);
    } finally {
      channel.close();
      conn.close();
    }
  }

  async testConnection() {
    return this._withConn(async (ch) => ch.write('/system/identity/print'));
  }

  async listHotspotUsers() {
    return this._withConn(async (ch) => ch.write('/ip/hotspot/user/print'));
  }

  async addHotspotUser(payload) {
    return this._withConn(async (ch) =>
      ch.write('/ip/hotspot/user/add', [
        `=name=${payload.username}`,
        `=password=${payload.password}`,
        `=profile=${payload.profile || 'default'}`,
        ...(payload.address ? [`=address=${payload.address}`] : []),
      ])
    );
  }

  async setSimpleQueue(username, maxLimit) {
    return this._withConn(async (ch) =>
      ch.write('/queue/simple/add', [`=name=${username}`, `=target=${username}`, `=max-limit=${maxLimit}`])
    );
  }

  async createFirewallRule(type, params) {
    const commandMap = {
      filter: '/ip/firewall/filter/add',
      nat: '/ip/firewall/nat/add',
      mangle: '/ip/firewall/mangle/add',
    };
    return this._withConn(async (ch) =>
      ch.write(commandMap[type], Object.entries(params).map(([k, v]) => `=${k}=${v}`))
    );
  }

  async addDnsBlock(domain) {
    return this._withConn(async (ch) =>
      ch.write('/ip/dns/static/add', [`=name=${domain}`, '=address=0.0.0.0', '=ttl=1d'])
    );
  }

  async addTlsSniBlock(hostname) {
    // RouterOS command example for SNI based blocking
    return this.createFirewallRule('filter', {
      chain: 'forward',
      'tls-host': hostname,
      action: 'drop',
      comment: `sni_block_${hostname}`,
    });
  }

  async runTorch(interfaceName = 'ether1') {
    return this._withConn(async (ch) =>
      ch.write('/tool/torch', [`=interface=${interfaceName}`, '=duration=3'])
    );
  }

  async backupCreate(name) {
    return this._withConn(async (ch) => ch.write('/system/backup/save', [`=name=${name}`]));
  }

  async backupRestore(name) {
    return this._withConn(async (ch) => ch.write('/system/backup/load', [`=name=${name}`]));
  }
}

module.exports = MikroTikService;
