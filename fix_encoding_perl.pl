
use strict;
use warnings;
use File::Find;
use Encode;

my $root = 'c:\Users\acer\Desktop\Programacion web\AE Falcons\ae-falcons';

find(\&wanted, $root);

sub wanted {
    if (/\.html$/) {
        my $file = $File::Find::name;
        
        # Read the file as raw bytes
        open my $in, '<:raw', $file or die "Could not open $file: $!";
        my $content = do { local $/; <$in> };
        close $in;

        # Core Mojibake replacements (UTF-8 bytes misinterpreted as ISO-8859-1)
        # Ã³ (C3 B3) -> ó
        $content =~ s/\xc3\xb3/ó/g;
        # Ã¡ (C3 A1) -> á
        $content =~ s/\xc3\xa1/á/g;
        # Ã© (C3 A9) -> é
        $content =~ s/\xc3\xa9/é/g;
        # Ã­ (C3 AD) -> í
        $content =~ s/\xc3\xad/í/g;
        # Ã± (C3 B1) -> ñ
        $content =~ s/\xc3\xb1/ñ/g;
        # Ã“ (C3 93) -> Ó
        $content =~ s/\xc3\x93/Ó/g;
        # Ã  (C3 81) -> Á
        $content =~ s/\xc3\x81/Á/g;
        # Ã‰ (C3 89) -> É
        $content =~ s/\xc3\x89/É/g;
        # â†— (E2 86 97) -> ↗
        $content =~ s/\xe2\x86\x97/↗/g;
        # â†— specifically often looks like this in Mojibake: â†—
        $content =~ s/\xc3\xa2\xe2\x80\xa0\xe2\x80\x94/↗/g;
        
        # Specific CERÃ MICA
        $content =~ s/CER\xc3\x81MICA/CERÁMICA/g;
        $content =~ s/CER\xc3\xa1MICA/CERÁMICA/g;
        $content =~ s/CER\xc3\x83\x81MICA/CERÁMICA/g;
        $content =~ s/CER\xc3\x83\xa1MICA/CERÁMICA/g;
        $content =~ s/CER\xc3\x83\sMICA/CERÁMICA/g;
        $content =~ s/CER\xc3\sMICA/CERÁMICA/g;

        # Write back as UTF-8
        open my $out, '>:utf8', $file or die "Could not open $file: $!";
        print $out $content;
        close $out;
        
        print "Fixed $file\n";
    }
}
