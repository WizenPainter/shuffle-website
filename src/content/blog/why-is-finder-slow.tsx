import Link from "next/link";

export default function WhyIsFinderSlow() {
  return (
    <>
      <p>
        <strong>The short answer:</strong>{" "}to fix a slow Finder on a Mac,
        relaunch it first: hold <code>⌥</code>{" "}(Option), right-click the
        Finder icon in the Dock and choose Relaunch. If one folder is still
        slow, switch it to list view with <code>⌘2</code>, then press{" "}
        <code>⌘J</code>{" "}and turn off icon previews and &quot;Calculate all
        sizes.&quot; If every folder is slow, check for Spotlight indexing, a
        stuck cloud drive or a nearly full disk.
      </p>
      <p>
        Finder is slow when it does more work per file than you notice. Find
        your symptom in the table, and go to the matching section if you want
        to know why it happens.
      </p>

      <h2>What to do, by symptom</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>What you see</th>
              <th>Likely cause</th>
              <th>What to do</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Finder was fine yesterday, now everything is slow</td>
              <td>Finder itself is stuck</td>
              <td>
                <a href="#relaunch">Relaunch Finder</a>
              </td>
            </tr>
            <tr>
              <td>Slow in folders full of photos, videos or PDFs</td>
              <td>Icon previews</td>
              <td>
                <a href="#previews">List view, previews off</a>
              </td>
            </tr>
            <tr>
              <td>List view is slow, sizes fill in one by one</td>
              <td>Calculate all sizes</td>
              <td>
                <a href="#sizes">Turn it off</a>
              </td>
            </tr>
            <tr>
              <td>Only slow on a server or NAS</td>
              <td>Details fetched over the network</td>
              <td>
                <a href="#network">Skip .DS_Store files on shares</a>
              </td>
            </tr>
            <tr>
              <td>Only slow in iCloud Drive, Dropbox or OneDrive</td>
              <td>The sync app</td>
              <td>
                <a href="#cloud">Pause or update the sync app</a>
              </td>
            </tr>
            <tr>
              <td>Slow since a macOS update or a big copy</td>
              <td>Spotlight is indexing</td>
              <td>
                <a href="#spotlight">Leave the Mac on and plugged in</a>
              </td>
            </tr>
            <tr>
              <td>Everything on the Mac is slow, not just Finder</td>
              <td>Full disk, or another app</td>
              <td>
                <a href="#whole-mac">Check storage and Activity Monitor</a>
              </td>
            </tr>
            <tr>
              <td>Only slow in folders with tens of thousands of files</td>
              <td>The size of the folder</td>
              <td>
                <a href="#huge">Split it, or use another app</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Why Finder slows down</h2>
      <p>
        When Finder shows a folder, it does not just read the list of names. For
        each item it may also:
      </p>
      <ul>
        <li>
          create or load a <strong>preview</strong>{" "}of what is inside the
          file,
        </li>
        <li>
          read <strong>extra details</strong>{" "}such as tags, comments and
          dates,
        </li>
        <li>
          work out <strong>which icon</strong>{" "}to show, which for documents
          depends on the app that opens them,
        </li>
        <li>
          add up <strong>folder sizes</strong>, if you turned that on, by going
          through everything inside each folder.
        </li>
      </ul>
      <p>
        Each step is quick for one file. For thousands of files, repeated as
        you scroll, it becomes the wait you notice. Most of the fixes below turn
        off work you didn&apos;t ask for.
      </p>

      <h2 id="relaunch">1. Relaunch Finder</h2>
      <p>
        Finder runs from the moment you log in, so it can get stuck like any
        other app. Hold <code>⌥</code>, right-click the Finder icon in the Dock
        and choose <strong>Relaunch</strong>. You can also press{" "}
        <code>⌥⌘Esc</code>, select Finder and click Relaunch. Your files are
        not affected; only Finder&apos;s windows close for a moment. Let any
        copy finish first.
      </p>

      <h2 id="previews">2. Turn off icon previews</h2>
      <p>
        In icon view, Finder draws a small picture of every image, PDF and
        video. In a folder of camera photos that is a lot of reading. Open the
        folder, press <code>⌘J</code>{" "}(View &gt; Show View Options) and turn
        off <strong>Show icon preview</strong>. Or press <code>⌘2</code>{" "}for
        list view, where the pictures are much smaller.
      </p>

      <h2 id="sizes">3. Turn off &quot;Calculate all sizes&quot;</h2>
      <p>
        In list view this option shows the size of each folder, and to do that
        Finder has to go through everything inside it. Press <code>⌘J</code>{" "}
        in list view and turn off <strong>Calculate all sizes</strong>. When you
        need the size of one folder, select it and press <code>⌘I</code>.
      </p>

      <h2 id="network">4. On a network drive, skip .DS_Store files</h2>
      <p>
        Finder keeps each folder&apos;s view settings in a hidden file called{" "}
        <code>.DS_Store</code>, and on a server it has to fetch that over the
        network. Apple documents{" "}
        <a
          href="https://support.apple.com/en-us/102064"
          target="_blank"
          rel="noreferrer"
        >
          a setting to speed up browsing on SMB shares
        </a>
        :
      </p>
      <pre>
        <code>
          defaults write com.apple.desktopservices DSDontWriteNetworkStores
          -bool TRUE
        </code>
      </pre>
      <p>
        Log out and back in afterwards. Folders on shares will then be listed
        by name and won&apos;t remember other view settings. Our guide to{" "}
        <Link href="/blog/finder-slow-network-drive">
          Finder being slow on a network drive
        </Link>{" "}
        shows how to tell whether Finder or the network is to blame.
      </p>

      <h2 id="cloud">5. Check your cloud drive</h2>
      <p>
        iCloud Drive, Dropbox, OneDrive and Google Drive can show files that are
        not on your Mac yet. Finder asks the sync app about each one: is it
        downloaded, waiting or only online? If that app is stuck, the folder is
        stuck with it. Pause syncing, or quit the app and open it again, then
        install its updates. For a folder you use every day, choose the option
        that keeps it downloaded.
      </p>

      <h2 id="spotlight">6. Let Spotlight finish</h2>
      <p>
        After a macOS update, a restore or a large copy, Spotlight reads your
        files again so you can search them. Apple says this{" "}
        <a
          href="https://support.apple.com/en-us/102321"
          target="_blank"
          rel="noreferrer"
        >
          can take hours or even days
        </a>
        , and goes faster when the Mac is plugged in and not in use. Press{" "}
        <code>⌘Space</code>: if it is indexing, you see a progress bar at the
        top. If it never ends on one disk, you can erase that disk&apos;s index
        so it is built again:
      </p>
      <pre>
        <code>sudo mdutil -E /Volumes/Name</code>
      </pre>

      <h2 id="whole-mac">7. If the whole Mac is slow</h2>
      <p>
        Then Finder is probably not the cause. Open System Settings &gt; General
        &gt; Storage and make room if the disk is nearly full. Then open
        Activity Monitor and sort by CPU to see what is keeping the Mac busy.
        Names starting with <code>mds</code>{" "}belong to Spotlight.
      </p>

      <h2 id="huge">8. Very large folders</h2>
      <p>
        With tens of thousands of files in one folder, you may do all of the
        above and still wait. Splitting the folder helps in any app: by year,
        by project or by first letter. If you can&apos;t, because a camera, a
        program or a script fills it, list view sorted by name is the least
        work for Finder.
      </p>
      <p>
        The other option is an app designed for big folders. That comes down to
        three things: drawing only the rows on screen, loading details in the
        background, and drawing on the GPU. We explain them in{" "}
        <Link href="/blog/what-makes-a-file-manager-fast">
          what makes a file manager fast
        </Link>
        . <Link href="/">Shuffle</Link>, which we make, works that way. It is
        free and open source, and runs next to Finder, so you can open your
        slowest folder in both and compare. For other choices, see{" "}
        <Link href="/blog/best-finder-alternatives-macos">
          the best macOS Finder alternatives
        </Link>
        .
      </p>

      <h2>Common questions</h2>
      <h3>Does relaunching Finder delete anything?</h3>
      <p>
        No. It closes Finder&apos;s windows and starts it again. Your files and
        the desktop come back as they were.
      </p>
      <h3>Why is Finder slow after a macOS update?</h3>
      <p>
        Usually because Spotlight is indexing again. Leave the Mac on and
        plugged in, overnight if you can, before you change any settings.
      </p>
      <h3>Will a cleaning app fix a slow Finder?</h3>
      <p>
        Only if the disk is nearly full, and you can free up space yourself in
        System Settings &gt; General &gt; Storage. Previews, folder sizes and
        network drives are settings, and changing them is free.
      </p>

      <div className="callout">
        <p>
          <strong>TL;DR</strong>{" "}- relaunch Finder. In a slow folder, use
          list view and turn off icon previews and &quot;Calculate all
          sizes.&quot; On a network drive, make Finder skip .DS_Store files.
          After an update, wait for Spotlight. If only huge folders are slow,
          split them or open them in a file manager made for that, such as{" "}
          <Link href="/">Shuffle</Link>{" "}(ours, free and open source).
        </p>
      </div>
    </>
  );
}
