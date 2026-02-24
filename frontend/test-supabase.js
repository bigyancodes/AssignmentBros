const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = "https://mybpomisxccdtlpgtskq.supabase.co";
const supabaseKey = "sb_publishable_y6Lo21kbLQObavSXaXCuXA_ihkqTJBo";

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
    console.log("Testing Supabase connection...");

    // Try to insert a test lead
    const { data: insertData, error: insertError } = await supabase
        .from('leads')
        .insert([{ title: 'Test Lead', description: 'Checking connection' }])
        .select();

    if (insertError) {
        console.error("❌ Connection failed or 'leads' table doesn't exist. Error:", insertError.message);
    } else {
        console.log("✅ Connection successful! 'leads' table exists and accepts data.");

        // Clean up test lead
        if (insertData && insertData.length > 0) {
            await supabase.from('leads').delete().eq('id', insertData[0].id);
            console.log("✅ Cleaned up test lead.");
        }
    }

    // Try to test uploads bucket
    const { data: bucketData, error: bucketError } = await supabase.storage.getBucket('uploads');
    if (bucketError) {
        console.error("❌ 'uploads' bucket check failed. Error:", bucketError.message);
    } else {
        console.log("✅ 'uploads' bucket exists!");
    }
}

testConnection();
