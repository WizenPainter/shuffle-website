import Link from "next/link";

export default function SftpInAMacFileManager() {
  return (
    <>
      <p>
        <strong>The short answer:</strong>{" "}Finder cannot connect to an SFTP
        server. Its Connect to Server window handles SMB, NFS, WebDAV and
        read-only FTP. To browse a server over SFTP next to your own files,
        you need another app: <Link href="/">Shuffle</Link>, Strata Files and
        Double Commander do it for free, and Cyberduck is a free app made only
        for transfers.
      </p>
      <p>
        Shuffle is our app, so weigh what we say about it accordingly. We
        checked the facts about the others on each developer&apos;s own site or
        repository on December 29, 2026, and what Finder supports in{" "}
        <a
          href="https://support.apple.com/guide/mac-help/servers-shared-computers-connect-mac-mchlp3015/mac"
          target="_blank"
          rel="noreferrer"
        >
          Apple&apos;s Mac User Guide
        </a>
        .
      </p>

      <h2>First, check that you need SFTP</h2>
      <p>
        SFTP moves files over SSH, the same secure connection you use to log in
        to a server from Terminal. Despite the name, it is not FTP. If your
        host gave you an SSH login, you almost certainly have SFTP too, on port
        22 unless they said otherwise.
      </p>
      <p>
        If the address you were given starts with <code>smb://</code>, as it
        does for most office servers and home network drives, you don&apos;t
        need any of this. In Finder, choose Go &gt; Connect to Server, or press{" "}
        <kbd>⌘K</kbd>, and type it there. For plain FTP, Finder can copy files
        from the server but not to it.
      </p>

      <h2>Mac apps that open SFTP servers</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>App</th>
              <th>Price</th>
              <th>Kind of app</th>
              <th>Also connects to</th>
              <th>Needs</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Shuffle</strong>{" "}(ours)
              </td>
              <td>Free, MIT</td>
              <td>File manager</td>
              <td>WebDAV and SMB, mounted by macOS</td>
              <td>macOS 12+</td>
            </tr>
            <tr>
              <td>
                <strong>Strata Files</strong>
              </td>
              <td>Free, MIT</td>
              <td>File manager</td>
              <td>S3, SMB, WebDAV</td>
              <td>macOS 26+, Apple Silicon</td>
            </tr>
            <tr>
              <td>
                <strong>Double Commander</strong>
              </td>
              <td>Free, GPL-2.0</td>
              <td>File manager</td>
              <td>FTP, FTPS, SCP</td>
              <td>Apple Silicon or Intel</td>
            </tr>
            <tr>
              <td>
                <strong>Cyberduck</strong>
              </td>
              <td>Free, GPL; asks for a donation</td>
              <td>Transfer app</td>
              <td>FTP, WebDAV, S3, Google Drive, Dropbox and more</td>
              <td>macOS 10.13+</td>
            </tr>
            <tr>
              <td>
                <strong>ForkLift 4</strong>
              </td>
              <td>From $19.95 once</td>
              <td>File manager</td>
              <td>FTP, WebDAV, S3, Google Drive, Dropbox and more</td>
              <td>macOS 14.6+</td>
            </tr>
            <tr>
              <td>
                <strong>QSpace</strong>
              </td>
              <td>From $12.99, plus $0.99 for the server extension</td>
              <td>File manager</td>
              <td>FTP, WebDAV, S3, Google Drive, Dropbox and more</td>
              <td>macOS 10.15+</td>
            </tr>
            <tr>
              <td>
                <strong>Commander One</strong>
              </td>
              <td>$29.99 once, PRO Pack</td>
              <td>File manager</td>
              <td>FTP, WebDAV, S3, Google Drive, Dropbox and more</td>
              <td>macOS 10.13+</td>
            </tr>
            <tr>
              <td>
                <strong>Transmit 5</strong>
              </td>
              <td>$45 once</td>
              <td>Transfer app</td>
              <td>See Panic&apos;s site</td>
              <td>macOS 13+</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Prices are US dollars before tax, on December 29, 2026. QSpace&apos;s
        are marked as sale prices.
      </p>

      <h2>How to connect with Shuffle</h2>
      <ol>
        <li>
          Click <strong>Connect to Server…</strong>{" "}under Servers in the
          sidebar.
        </li>
        <li>
          Type the address as <code>sftp://name@example.com</code>, adding a
          port at the end if it isn&apos;t 22, such as <code>:2222</code>.
        </li>
        <li>
          The first time, Shuffle shows the server&apos;s fingerprint and asks
          if you trust it. Compare it with the one your host publishes.
        </li>
        <li>
          Sign in with a key from your SSH agent, a key file, or a password,
          which is saved in the macOS Keychain.
        </li>
      </ol>
      <p>
        If you already connect from Terminal, you can skip the typing. Shuffle
        reads <code>~/.ssh/config</code>, so the hosts in it appear in the
        sidebar with their keys, agents and jump hosts. After that the server
        behaves like a folder: preview a file without downloading it by hand,
        open one in its usual app and have each save sent back, or split the
        window and copy between the server and your Mac. Transfers can be
        paused, resumed and retried.
      </p>

      <h2>When another app is the better choice</h2>
      <ul>
        <li>
          <strong>You also use S3 or plain FTP.</strong>{" "}Shuffle has no
          client for either. Cyberduck covers both for free. ForkLift does it
          inside a two-pane file manager.
        </li>
        <li>
          <strong>You keep two folders in sync.</strong>{" "}Shuffle does not
          compare or sync folders. ForkLift and Strata Files do.
        </li>
        <li>
          <strong>You upload to a server once a month.</strong>{" "}Cyberduck is
          enough, and you keep Finder for everything else.
        </li>
        <li>
          <strong>You are happy in Terminal.</strong>{" "}macOS already includes{" "}
          <code>sftp</code>, <code>scp</code>{" "}and <code>rsync</code>. Nothing
          to install.
        </li>
      </ul>

      <h2>If it won&apos;t connect</h2>
      <ul>
        <li>
          <strong>Test it in Terminal first.</strong>{" "}Run{" "}
          <code>sftp name@example.com</code>. If that fails too, the problem is
          the address, the login or the server, not the app.
        </li>
        <li>
          <strong>The server&apos;s key has changed.</strong>{" "}This happens
          when a server is reinstalled, but it can also mean someone is
          intercepting the connection. Ask whoever runs the server before you
          accept the new key.
        </li>
        <li>
          <strong>Your key has a passphrase.</strong>{" "}Load it into the agent
          with <code>ssh-add</code>{" "}and try again.
        </li>
        <li>
          <strong>Your host only offers FTP or FTPS.</strong>{" "}Those are
          different protocols, so an SFTP app will not connect. Use Cyberduck,
          or ask the host to turn on SFTP.
        </li>
      </ul>

      <div className="callout">
        <p>
          <strong>TL;DR</strong>{" "}- Finder has no SFTP. For a file manager
          that has it for free, use <Link href="/">Shuffle</Link>{" "}(ours, macOS
          12+), Strata Files (macOS 26, Apple Silicon) or Double Commander.
          For S3 and FTP as well, use Cyberduck, which is free, or{" "}
          <Link href="/vs/forklift">ForkLift</Link>, which is paid.
        </p>
      </div>
    </>
  );
}
