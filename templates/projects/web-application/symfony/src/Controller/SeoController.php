<?php
declare(strict_types=1);

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

// sitemap.xml et robots.txt GENERES (routes publiques + catalogue
// en base), jamais de fichier statique qui vieillit. Robots
// d'entrainement IA refuses par defaut, reversible sur decision
// client ; robots de recherche autorises.
final class SeoController extends AbstractController
{
    #[Route('/robots.txt', name: 'seo_robots', methods: ['GET'])]
    public function robots(): Response
    {
        $lines = [
            'User-agent: GPTBot', 'Disallow: /', '',
            'User-agent: ClaudeBot', 'Disallow: /', '',
            'User-agent: CCBot', 'Disallow: /', '',
            'User-agent: *', 'Allow: /',
            'Sitemap: /sitemap.xml', '',
        ];

        return new Response(implode("\n", $lines), 200, ['Content-Type' => 'text/plain']);
    }

    #[Route('/sitemap.xml', name: 'seo_sitemap', methods: ['GET'])]
    public function sitemap(): Response
    {
        // TODO projet : enumerer routes publiques FR/EN + catalogue.
        $xml = '<?xml version="1.0" encoding="UTF-8"?>'
            . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>';

        return new Response($xml, 200, ['Content-Type' => 'application/xml']);
    }
}
