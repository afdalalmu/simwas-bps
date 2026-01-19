<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Arsip;

class UpdateStatusArsip extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'arsip:update-status';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Update status arsip menjadi LEWAT_RETENSI';

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        Arsip::where('status', 'AKTIF')
            ->whereDate('berakhir_pada', '<', now())
            ->update(['status' => 'LEWAT_RETENSI']);
    }
}
