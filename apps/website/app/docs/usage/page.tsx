import type { Metadata } from 'next';
import { DocsNav } from '../../../components/DocsNav';
import { SUPPORT_WHATSAPP_LABEL, whatsappUrl } from '../../../lib/site';

export const metadata: Metadata = {
  title: 'User guide — StockPilot',
  description:
    'A simple guide to installing StockPilot, selling, managing stock, recording credit and reading your reports.',
};

export default function UsagePage() {
  return (
    <main className="docs-page">
      <div className="container">
        <div className="docs-head">
          <span className="eyebrow">User guide</span>
          <h1>StockPilot, explained simply</h1>
          <p>
            For shop owners and cashiers. Plain words, short steps. Start at the top the first
            time, then use the sections you need.
          </p>
        </div>
        <div className="docs-grid">
          <DocsNav current="/docs/usage" />
          <div className="prose">
            <h2 id="what">1. What StockPilot does</h2>
            <p>StockPilot is a shop computer program. It does three jobs:</p>
            <ol>
              <li>
                <strong>Sells</strong> — take payments and print receipts.
              </li>
              <li>
                <strong>Counts stock</strong> — every sale reduces your stock by itself.
              </li>
              <li>
                <strong>Shows your money</strong> — sales, profit, expenses, who owes you.
              </li>
            </ol>
            <p>
              It works without internet. Internet is needed only twice: when you activate your
              licence, and when you download updates.
            </p>

            <h2 id="install">2. Install it (one time)</h2>
            <ol>
              <li>Buy a licence on this website. Your licence key comes by email.</li>
              <li>Download the installer. It is a ZIP file.</li>
              <li>
                Right-click the ZIP and choose <strong>Extract All</strong>.
              </li>
              <li>Open the folder and double-click the setup file.</li>
              <li>
                If Windows shows <strong>Windows protected your PC</strong>, press{' '}
                <strong>More info</strong>, then <strong>Run anyway</strong>.
              </li>
              <li>
                If Windows asks <strong>Do you want to allow this app to make changes?</strong>,
                press <strong>Yes</strong>.
              </li>
              <li>
                Press <strong>Install</strong>, then <strong>Finish</strong>.
              </li>
              <li>
                Open <strong>StockPilot</strong> from the desktop.
              </li>
            </ol>
            <p>
              Windows needs: Windows 10 or 11 (64-bit), 4 GB memory, and 500 MB free space.
            </p>

            <h2 id="first-run">3. First time you open it</h2>
            <p>StockPilot asks three questions.</p>
            <h3>Step 1 — Business</h3>
            <ul>
              <li>Business name (this prints on receipts)</li>
              <li>What kind of business (shop, restaurant, pharmacy…)</li>
              <li>State, area, address, phone, email</li>
              <li>Tax name and rate (VAT is already filled in at 7.5%)</li>
            </ul>
            <h3>Step 2 — Location</h3>
            <p>The shop or branch name. For one shop, keep Main Store.</p>
            <h3>Step 3 — Administrator</h3>
            <ul>
              <li>Your name</li>
              <li>Your email (this is your login)</li>
              <li>Your password: at least 8 characters, with letters and numbers</li>
            </ul>
            <p>
              Press <strong>Complete setup</strong>. You are now signed in.
            </p>
            <p>
              <strong>Now put in your licence key:</strong>
            </p>
            <ol>
              <li>
                Open <strong>Settings</strong>.
              </li>
              <li>
                Find the <strong>License</strong> card.
              </li>
              <li>
                Paste your key. It starts with <strong>ANQ1</strong>.
              </li>
              <li>
                Press <strong>Activate this computer</strong>.
              </li>
            </ol>
            <p>
              You will see the badge <strong>Licensed</strong>. Done.
            </p>
            <p>
              The key works on one computer. If you change computers, press{' '}
              <strong>Deactivate this computer</strong> on the old one first.
            </p>

            <h2 id="around">4. Getting around</h2>
            <p>The menu is on the left. It is grouped like a shop:</p>
            <ul>
              <li>
                <strong>Main</strong> — Dashboard, today&apos;s sales at a glance.
              </li>
              <li>
                <strong>Sell</strong> — Point of Sale (the till), Tables, Returns.
              </li>
              <li>
                <strong>Products</strong> — your item list, labels, units and brands.
              </li>
              <li>
                <strong>Inventory</strong> — stock levels, adjustments, transfers.
              </li>
              <li>
                <strong>Purchases</strong> — buying stock from suppliers.
              </li>
              <li>
                <strong>Contacts</strong> — customers, suppliers, debtors.
              </li>
              <li>
                <strong>Reports</strong> — all your reports and profit.
              </li>
              <li>
                <strong>Finance</strong> — expenses, cash and bank.
              </li>
              <li>
                <strong>Setup</strong> — staff, modules, settings.
              </li>
            </ul>
            <p>If a menu item is missing, that feature is switched off. See section 13.</p>

            <h2 id="sell">5. Sell something</h2>
            <ol>
              <li>
                Open <strong>Point of Sale</strong>.
              </li>
              <li>
                Find the item: tap it on the grid, or type its name or barcode in the search box and
                press <strong>Enter</strong>.
              </li>
              <li>It moves to the cart. Tap again to add more.</li>
              <li>To change quantity, type the number in the cart.</li>
              <li>To reduce a price, put a discount on that line. For the whole bill, use the bill discount.</li>
              <li>
                Press <strong>Charge</strong>.
              </li>
              <li>
                Choose how the customer pays:
                <ul>
                  <li>
                    <strong>Cash</strong> — type what they gave you; change is shown.
                  </li>
                  <li>
                    <strong>Transfer</strong> — type the bank reference.
                  </li>
                  <li>
                    <strong>POS</strong> — card machine; type the reference.
                  </li>
                  <li>
                    <strong>Credit</strong> — pay later. Needs a saved customer.
                  </li>
                </ul>
              </li>
              <li>
                Press <strong>Complete</strong>. The receipt prints and stock goes down.
              </li>
            </ol>
            <p>
              Made a mistake today? Open the sale in history and press <strong>Void</strong>. Give a
              reason. Stock comes back.
            </p>

            <h2 id="returns">6. Take something back (returns)</h2>
            <ol>
              <li>
                Open <strong>Returns &amp; Exchanges</strong>.
              </li>
              <li>Find the customer&apos;s receipt — scan it or search the receipt number.</li>
              <li>Tick the items coming back.</li>
              <li>
                Choose <strong>Refund</strong> or <strong>Exchange</strong>.
              </li>
              <li>Type a reason. It must be at least 3 characters.</li>
              <li>Confirm. Stock goes back on the shelf.</li>
            </ol>
            <p>You cannot return the same sale twice. The till will stop you.</p>

            <h2 id="products">7. Add a product</h2>
            <ol>
              <li>
                Open <strong>List Products</strong>.
              </li>
              <li>
                Press <strong>New product</strong>.
              </li>
              <li>
                Fill in the name, SKU if you use one, and barcode (type it or scan it).
              </li>
              <li>Enter the cost price (what you paid) and selling price (what the customer pays).</li>
              <li>Enter opening stock (how many you have now) and reorder level (when to warn you).</li>
              <li>Add a photo if you like. It shows on the till and makes selling faster.</li>
              <li>
                Press <strong>Save</strong>.
              </li>
            </ol>
            <p>
              Do not edit stock numbers by hand here. Change stock with a sale, a purchase, or a
              Stock Adjustment. That keeps a record of what happened.
            </p>

            <h2 id="stock">8. Stock</h2>
            <p>
              <strong>Check stock:</strong> open <strong>Inventory → Stock levels</strong>. Red items
              are low.
            </p>
            <p>
              <strong>Correct a wrong count</strong> (breakage, theft, miscount):
            </p>
            <ol>
              <li>
                Open <strong>Stock Adjustments</strong>.
              </li>
              <li>Pick the product and type the correct quantity.</li>
              <li>Type the reason. Be honest — your accountant will see it.</li>
              <li>Save.</li>
            </ol>
            <p>
              <strong>Move stock to another branch:</strong> <strong>Stock Transfers → New transfer</strong>.
            </p>
            <p>
              <strong>Expiry dates:</strong> open <strong>Batches &amp; Expiry</strong>. Soonest
              expiry is on top, and StockPilot sells near-expiry stock first.
            </p>

            <h2 id="purchases">9. Buy from a supplier</h2>
            <ol>
              <li>
                Add the supplier first: <strong>Contacts → Suppliers → New supplier</strong>.
              </li>
              <li>
                Open <strong>Purchases → New purchase</strong>.
              </li>
              <li>Add each item: product, quantity, cost price.</li>
              <li>Save as draft if the goods have not arrived.</li>
              <li>
                When the goods arrive, open the draft and press <strong>Receive</strong>.
              </li>
            </ol>
            <p>
              Receiving is what adds stock. It also records what you owe the supplier. To record a
              payment, open the purchase and enter it. Returning bad goods? Use{' '}
              <strong>Purchase Returns</strong>.
            </p>

            <h2 id="customers">10. Customers and credit</h2>
            <p>
              <strong>Add a customer:</strong> <strong>Contacts → Customers → New customer</strong>.
              Enter name and phone, then a credit limit — the most they may owe. Put 0 for cash
              only.
            </p>
            <p>
              <strong>Sell on credit:</strong> at the till, pick the customer, then choose{' '}
              <strong>Credit</strong>. The amount must match exactly — no change on credit.
            </p>
            <p>
              <strong>Who owes you?</strong> Open <strong>Debtors</strong>. Oldest debt is on top.
              Open a customer to record their payment.
            </p>

            <h2 id="staff">11. Staff</h2>
            <ol>
              <li>
                Open <strong>Users &amp; Roles</strong>.
              </li>
              <li>
                Press <strong>Add staff</strong>.
              </li>
              <li>Give a full name, email and password.</li>
              <li>Choose what they may do.</li>
            </ol>
            <p>
              A good cashier can sell, see stock and take returns. They should not see reports,
              finance or settings. StockPilot will not let you remove the last manager, so you cannot
              lock yourself out.
            </p>

            <h2 id="money">12. Your money</h2>
            <p>
              <strong>Expenses</strong> (rent, salaries, fuel): <strong>Finance → Expenses → Add expense</strong>.
              Pick a category and save.
            </p>
            <p>
              <strong>Cash and bank:</strong> open <strong>Finance → Cash &amp; Bank</strong>. Set the
              opening balance once so it matches your bank. When you carry cash to the bank, record a
              transfer so both sides agree.
            </p>
            <p>
              <strong>Reports:</strong> open <strong>Reports</strong> and choose the dates at the top.
              Every report can be exported to CSV for Excel.
            </p>
            <p>
              <strong>Profit:</strong> <strong>Reports → Profit &amp; Loss</strong> shows sales, cost,
              expenses and what is left. If profit looks wrong, check the cost price on your products
              first.
            </p>

            <h2 id="modules">13. Turn features on or off</h2>
            <p>
              Open <strong>Setup → Install Modules</strong>. Switch on only what you use: tables,
              expiry, price lists, loyalty, returns, transfers, customers, purchases, suppliers, tax,
              expenses, cash and bank, finance.
            </p>
            <p>
              Switching a feature off does not delete data. You can switch it back on later.
            </p>

            <h2 id="settings">14. Printer, backups and updates</h2>
            <p>
              <strong>Receipt printer:</strong> <strong>Settings → Receipt printer</strong>. Pick the
              printer, choose 58, 76 or 80 mm, and tick automatic printing. Press the test button to
              print a sample.
            </p>
            <p>
              <strong>Backups:</strong> StockPilot saves copies by itself. See{' '}
              <strong>Settings → Backups</strong>. Copy a backup to a flash drive every week and keep
              one outside the shop.
            </p>
            <p>
              <strong>Restore</strong> only when your data is damaged. Take a fresh backup first.
            </p>
            <p>
              <strong>Updates:</strong> <strong>Settings → License and updates</strong>.
            </p>

            <h2 id="problems">15. Common problems</h2>
            <ul>
              <li>
                <strong>Windows protected your PC</strong> — press More info, then Run anyway. This
                is normal for a new app.
              </li>
              <li>
                <strong>Payment says still pending</strong> — wait 2 minutes. Do not pay twice. The
                key arrives when the bank confirms.
              </li>
              <li>
                <strong>No licence email</strong> — check spam, then use Retrieve key with your order
                reference.
              </li>
              <li>
                <strong>This is not an AnalytIQ license key</strong> — part of the key was missed.
                Copy all of it, starting with ANQ.
              </li>
              <li>
                <strong>Already activated on another computer</strong> — on the old computer, open
                Settings → License → Deactivate this computer. Then activate here.
              </li>
              <li>
                <strong>Cannot reach the activation server</strong> — connect to the internet once,
                activate, then work offline.
              </li>
              <li>
                <strong>Receipt is squashed or cut</strong> — wrong paper width. Settings → Receipt
                printer, change 58/76/80 mm.
              </li>
              <li>
                <strong>Nothing prints</strong> — check the printer is on, the cable is in, and the
                right printer is chosen.
              </li>
              <li>
                <strong>Scanner types wrong letters</strong> — the scanner is set to the wrong
                keyboard. Set it to UK or US English.
              </li>
              <li>
                <strong>Forgot a password</strong> — there is no email reset. A manager can set a new
                one in Users &amp; Roles.
              </li>
              <li>
                <strong>Licence expired</strong> — the app becomes read-only. Your data is safe.
                Renew, then activate.
              </li>
              <li>
                <strong>Stock number looks wrong</strong> — use Stock Adjustments with a reason. Never
                delete and re-add the product.
              </li>
            </ul>

            <h2 id="words">16. Words used in the app</h2>
            <ul>
              <li>
                <strong>Till / POS</strong> — the selling screen.
              </li>
              <li>
                <strong>Line</strong> — one item in the cart.
              </li>
              <li>
                <strong>Tender</strong> — how the customer paid.
              </li>
              <li>
                <strong>Void</strong> — cancel a sale made by mistake, same day.
              </li>
              <li>
                <strong>Refund</strong> — customer brings goods back.
              </li>
              <li>
                <strong>Adjustment</strong> — correcting a stock count.
              </li>
              <li>
                <strong>Draft</strong> — a purchase saved but not yet received.
              </li>
              <li>
                <strong>Debtor</strong> — a customer who owes you.
              </li>
              <li>
                <strong>Reorder level</strong> — when the app warns you stock is low.
              </li>
              <li>
                <strong>Batch</strong> — a group of stock with the same expiry date.
              </li>
            </ul>

            <h2 id="routine">17. Your daily routine</h2>
            <p>
              <strong>Morning:</strong> open the dashboard, check low stock and anything expiring,
              check the drawer.
            </p>
            <p>
              <strong>During the day:</strong> sell and print receipts. Take returns with a reason.
            </p>
            <p>
              <strong>Evening:</strong> check today&apos;s total in Reports, record any cash you
              carried to the bank, and look at Debtors.
            </p>
            <p>
              If something goes wrong, take a backup first, then ask for help. WhatsApp us on{' '}
              <a href={whatsappUrl('Hi StockPilot, I need help with the app.')} target="_blank" rel="noreferrer">
                {SUPPORT_WHATSAPP_LABEL}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
