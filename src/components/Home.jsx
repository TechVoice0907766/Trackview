import { useState } from 'react';
import './Home.css';
import { Plus, TrendingDown, TrendingUp, Home as Homeicon } from 'lucide-react';
function Home(){
    const [ transactions ] = useState([
        { id: 1,title :'Salary', amount : 3500,type :'income', date :'2025-01-25' },
        { id: 2,title :'Rent', amount : 1200,type :'expense', date :'2025-02-25' },
        { id: 3,title :'Grocery', amount : 150,type :'expense', date :'2025-04-25' },
        { id: 4,title :'Freelance', amount : 500,type :'income', date :'2025-05-25' },
        { id: 5,title :'Transport', amount : 80,type :'expense', date :'2025-07-25' },
    ]);

    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount,0);
    const totalExpenses = transactions.filter(t=> t.type === 'expense').reduce((sum, t)=> sum + t.amount,0);
    const balance = totalIncome - totalExpenses;
    return(
        <div className='home-container'>
            <div className='home-header'>
                <div className='logo-icon'></div>
                <h1 className='app-title'>Trackview</h1>
            </div>

            <div className='balance-card'>
                <p className='balance-label'>Total Balance</p>
                <h2 className='balance-amount'>${balance.toFixed(2)}</h2>
                <div className='balance-stats'>
                    <div className='stat-item'>
                        <TrendingUp size={16} className='income-icon'/>
                        <span className='stat-label'>Income</span>
                        <span className='stat-valueincome'>+${totalIncome.toFixed(2)}</span>
                    </div>

                    <div className='stat-divider'></div>
                    <div className='stat-item'>
                        <TrendingDown size={16} className='expense-icon'/>
                        <span className='stat-label'>Outgoing</span>
                        <span className='stat-valueexpense'>-${totalExpenses.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            <button className='add-record-btn'>
                <Plus size={20}/>
                <span>Add Record</span>
            </button>

            <section className='recent-activity'>
                <h3 className='section-title'>Record Activity</h3>
                {transactions.map((t) => (

                    <div key={t.id} className='transaction-item'>

                        <div className='transaction-info'>
                            <p className='transaction-title'>{t.title}</p>
                            <p className='transaction-date'>{t.date}</p>
                        </div>

                        <p className={t.type ==='income' ? 'transaction-amount income' : 'transcation-amount expense'}>
                            {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                        </p>
                    </div>

                ))}
            </section>
        </div>
    )
}
export default Home;